const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// 1. POOL DE CONEXIÓN A MYSQL (Datos configurados en Docker / Ubuntu Server)
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'park_user',
  password: process.env.DB_PASSWORD || 'UserPass2026!',
  database: process.env.DB_NAME || 'parkcontrol_db',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Prueba de conexión inicial
pool.getConnection()
  .then(conn => {
    console.log('✅ Conexión exitosa a la base de datos MySQL (parkcontrol_db)');
    conn.release();
  })
  .catch(err => {
    console.error('❌ Error conectando a MySQL:', err.message);
  });

// ==============================================================================
// 2. ENDPOINTS: GESTIÓN DE VEHÍCULOS (CRUD)
// ==============================================================================

// Listar vehículos
app.get('/api/vehiculos', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM vehiculo ORDER BY id_vehiculo DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Registrar nuevo vehículo
app.post('/api/vehiculos', async (req, res) => {
  const { placa, id_tipo_veh, observaciones } = req.body;
  if (!placa || !id_tipo_veh) {
    return res.status(400).json({ error: 'La placa y el tipo de vehículo son obligatorios.' });
  }

  try {
    const [existente] = await pool.query('SELECT id_vehiculo FROM vehiculo WHERE placa = ?', [placa.toUpperCase()]);
    if (existente.length > 0) {
      return res.status(409).json({ error: `La placa ${placa} ya se encuentra registrada.` });
    }

    const [resultado] = await pool.query(
      'INSERT INTO vehiculo (placa, id_tipo_veh, observaciones) VALUES (?, ?, ?)',
      [placa.toUpperCase(), id_tipo_veh, observaciones || null]
    );

    res.status(201).json({ mensaje: 'Vehículo registrado', id: resultado.insertId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Actualizar vehículo
app.put('/api/vehiculos/:placa', async (req, res) => {
  const { placa } = req.params;
  const { id_tipo_veh, observaciones } = req.body;

  try {
    const [resultado] = await pool.query(
      'UPDATE vehiculo SET id_tipo_veh = ?, observaciones = ? WHERE placa = ?',
      [id_tipo_veh, observaciones, placa.toUpperCase()]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ error: 'Vehículo no encontrado.' });
    }

    res.json({ mensaje: 'Vehículo actualizado exitosamente.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Eliminar vehículo
app.delete('/api/vehiculos/:placa', async (req, res) => {
  const { placa } = req.params;
  try {
    const [resultado] = await pool.query('DELETE FROM vehiculo WHERE placa = ?', [placa.toUpperCase()]);
    if (resultado.affectedRows === 0) {
      return res.status(404).json({ error: 'Vehículo no encontrado.' });
    }
    res.json({ mensaje: 'Vehículo eliminado del sistema.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==============================================================================
// 3. ENDPOINTS: CONTROL DE BAHÍAS Y TIEMPO REAL
// ==============================================================================

// Consultar estado de todas las bahías
app.get('/api/bahias', async (req, res) => {
  try {
    const consulta = `
      SELECT b.id_bahia, b.codigo_bahia, b.estado, t.nombre_tipo AS tipo,
             r.id_registro, v.placa, r.fecha_ingreso
      FROM bahia b
      JOIN tipo_vehiculo t ON b.id_tipo_veh = t.id_tipo_veh
      LEFT JOIN registro_estancia r ON b.id_bahia = r.id_bahia AND r.estado = 'ACTIVO'
      LEFT JOIN vehiculo v ON r.id_vehiculo = v.id_vehiculo
      ORDER BY b.codigo_bahia ASC;
    `;
    const [rows] = await pool.query(consulta);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==============================================================================
// 4. ENDPOINTS: ENTRADAS, SALIDAS Y LIQUIDACIÓN
// ==============================================================================

// Registrar entrada (Check-in)
app.post('/api/estancias/entrada', async (req, res) => {
  const { placa, codigo_bahia, id_tipo_veh, id_usuario } = req.body;

  if (!placa || !codigo_bahia) {
    return res.status(400).json({ error: 'Faltan datos obligatorios (placa, bahía).' });
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // 1. Asegurar o crear el vehículo en el catálogo
    let [veh] = await conn.query('SELECT id_vehiculo FROM vehiculo WHERE placa = ?', [placa.toUpperCase()]);
    let vehiculoId;

    if (veh.length === 0) {
      const [nuevo] = await conn.query(
        'INSERT INTO vehiculo (placa, id_tipo_veh) VALUES (?, ?)',
        [placa.toUpperCase(), id_tipo_veh || 1]
      );
      vehiculoId = nuevo.insertId;
    } else {
      vehiculoId = veh[0].id_vehiculo;
    }

    // 2. Verificar disponibilidad de la bahía
    const [bahia] = await conn.query(
      'SELECT id_bahia, estado FROM bahia WHERE codigo_bahia = ? FOR UPDATE',
      [codigo_bahia]
    );

    if (bahia.length === 0 || bahia[0].estado !== 'DISPONIBLE') {
      await conn.rollback();
      return res.status(400).json({ error: 'La bahía seleccionada no está disponible.' });
    }

    const bahiaId = bahia[0].id_bahia;

    // 3. Crear el registro de estancia
    const [estancia] = await conn.query(
      'INSERT INTO registro_estancia (id_vehiculo, id_bahia, id_usuario, fecha_ingreso, estado) VALUES (?, ?, ?, NOW(), "ACTIVO")',
      [vehiculoId, bahiaId, id_usuario || 1]
    );

    // 4. Cambiar estado de la bahía a OCUPADO
    await conn.query('UPDATE bahia SET estado = "OCUPADO" WHERE id_bahia = ?', [bahiaId]);

    await conn.commit();
    res.status(201).json({
      mensaje: 'Entrada registrada exitosamente.',
      id_registro: estancia.insertId,
      placa: placa.toUpperCase(),
      bahia: codigo_bahia
    });
  } catch (error) {
    await conn.rollback();
    res.status(500).json({ error: error.message });
  } finally {
    conn.release();
  }
});

// Liquidar estancia y registrar salida (Check-out)
app.post('/api/estancias/salida', async (req, res) => {
  const { id_registro, metodo_pago } = req.body;

  if (!id_registro) {
    return res.status(400).json({ error: 'Se requiere el ID de registro de estancia.' });
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // 1. Consultar estancia y tarifa aplicable
    const consulta = `
      SELECT r.id_registro, r.id_bahia, r.fecha_ingreso, v.id_tipo_veh, v.placa,
             t.id_tarifa, t.valor_minuto, t.valor_hora
      FROM registro_estancia r
      JOIN vehiculo v ON r.id_vehiculo = v.id_vehiculo
      JOIN tarifa t ON v.id_tipo_veh = t.id_tipo_veh AND t.vigente = TRUE
      WHERE r.id_registro = ? AND r.estado = 'ACTIVO'
      FOR UPDATE;
    `;
    const [datos] = await conn.query(consulta, [id_registro]);

    if (datos.length === 0) {
      await conn.rollback();
      return res.status(404).json({ error: 'Estancia no encontrada o ya liquidada.' });
    }

    const reg = datos[0];
    const fechaIngreso = new Date(reg.fecha_ingreso);
    const fechaSalida = new Date();

    // Cálculo matemático de minutos transcurridos
    const diffMs = fechaSalida - fechaIngreso;
    const minutos = Math.max(Math.ceil(diffMs / (1000 * 60)), 1); // Mínimo 1 minuto

    // Cálculo del total a pagar según tarifa
    const totalPagar = minutos * Number(reg.valor_minuto);

    // 2. Crear la factura de cobro
    const [factura] = await conn.query(
      `INSERT INTO factura_cobro (id_registro, id_tarifa, minutos_totales, total_pagado, metodo_pago, fecha_emision)
       VALUES (?, ?, ?, ?, ?, NOW())`,
      [reg.id_registro, reg.id_tarifa, minutos, totalPagar, metodo_pago || 'EFECTIVO']
    );

    // 3. Actualizar la estancia a PAGADO y fijar fecha de salida
    await conn.query(
      'UPDATE registro_estancia SET fecha_salida = NOW(), estado = "PAGADO" WHERE id_registro = ?',
      [reg.id_registro]
    );

    // 4. Liberar la bahía
    await conn.query('UPDATE bahia SET estado = "DISPONIBLE" WHERE id_bahia = ?', [reg.id_bahia]);

    await conn.commit();
    res.json({
      mensaje: 'Cobro procesado y bahía liberada.',
      id_factura: factura.insertId,
      placa: reg.placa,
      minutos_estancia: minutos,
      total_pagado: totalPagar,
      metodo_pago: metodo_pago || 'EFECTIVO'
    });
  } catch (error) {
    await conn.rollback();
    res.status(500).json({ error: error.message });
  } finally {
    conn.release();
  }
});

// Consultar arqueo de caja (Facturación del turno)
app.get('/api/facturas/arqueo', async (req, res) => {
  try {
    const [facturas] = await pool.query(`
      SELECT f.id_factura, v.placa, f.minutos_totales, f.total_pagado, f.metodo_pago, f.fecha_emision
      FROM factura_cobro f
      JOIN registro_estancia r ON f.id_registro = r.id_registro
      JOIN vehiculo v ON r.id_vehiculo = v.id_vehiculo
      WHERE DATE(f.fecha_emision) = CURDATE()
      ORDER BY f.fecha_emision DESC;
    `);

    const totalRecaudado = facturas.reduce((sum, f) => sum + Number(f.total_pagado), 0);

    res.json({
      totalRecaudado,
      cantidadServicios: facturas.length,
      facturas
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor ParkControl Backend corriendo en puerto ${PORT}`);
});
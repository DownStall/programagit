/**
 * SERVICIO WEB API REST - PARKCONTROL
 * Evidencia: GA7-220501096-AA5-EV03
 * Descripción: Módulo completo de gestión de vehículos (CRUD) para el proyecto formativo.
 */

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Base de datos simulada en memoria para el módulo de Vehículos
let vehiculosBD = [
  { placa: 'ABC123', marca: 'Toyota', modelo: 'Corolla', color: 'Gris', idCliente: 101, idTipoVehiculo: 1 },
  { placa: 'XYZ789', marca: 'Yamaha', modelo: 'FZ25', color: 'Negro', idCliente: 102, idTipoVehiculo: 2 }
];

/**
 * 1. OBTENER TODOS LOS VEHÍCULOS
 * GET /api/vehiculos
 */
app.get('/api/vehiculos', (req, res) => {
  return res.status(200).json({
    status: 'success',
    total: vehiculosBD.length,
    data: vehiculosBD
  });
});

/**
 * 2. OBTENER UN VEHÍCULO POR PLACA
 * GET /api/vehiculos/:placa
 */
app.get('/api/vehiculos/:placa', (req, res) => {
  const { placa } = req.params;
  const vehiculo = vehiculosBD.find(v => v.placa.toUpperCase() === placa.toUpperCase());

  if (!vehiculo) {
    return res.status(404).json({
      status: 'error',
      mensaje: `No se encontró el vehículo con placa: ${placa}`
    });
  }

  return res.status(200).json({
    status: 'success',
    data: vehiculo
  });
});

/**
 * 3. REGISTRAR UN NUEVO VEHÍCULO
 * POST /api/vehiculos
 */
app.post('/api/vehiculos', (req, res) => {
  const { placa, marca, modelo, color, idCliente, idTipoVehiculo } = req.body;

  // Validación de campos obligatorios
  if (!placa || !marca || !modelo || !color) {
    return res.status(400).json({
      status: 'error',
      mensaje: 'Los campos placa, marca, modelo y color son obligatorios.'
    });
  }

  // Verificar duplicados
  const existe = vehiculosBD.find(v => v.placa.toUpperCase() === placa.toUpperCase());
  if (existe) {
    return res.status(400).json({
      status: 'error',
      mensaje: `El vehículo con placa ${placa} ya se encuentra registrado.`
    });
  }

  const nuevoVehiculo = {
    placa: placa.toUpperCase(),
    marca,
    modelo,
    color,
    idCliente: Number(idCliente) || 1,
    idTipoVehiculo: Number(idTipoVehiculo) || 1
  };

  vehiculosBD.push(nuevoVehiculo);

  return res.status(201).json({
    status: 'success',
    mensaje: 'Vehículo registrado exitosamente.',
    data: nuevoVehiculo
  });
});

/**
 * 4. ACTUALIZAR UN VEHÍCULO EXISTENTE
 * PUT /api/vehiculos/:placa
 */
app.put('/api/vehiculos/:placa', (req, res) => {
  const { placa } = req.params;
  const { marca, modelo, color, idCliente, idTipoVehiculo } = req.body;

  const indice = vehiculosBD.findIndex(v => v.placa.toUpperCase() === placa.toUpperCase());

  if (indice === -1) {
    return res.status(404).json({
      status: 'error',
      mensaje: `No se encontró el vehículo con placa: ${placa}`
    });
  }

  // Actualizar datos
  vehiculosBD[indice] = {
    ...vehiculosBD[indice],
    marca: marca || vehiculosBD[indice].marca,
    modelo: modelo || vehiculosBD[indice].modelo,
    color: color || vehiculosBD[indice].color,
    idCliente: idCliente ? Number(idCliente) : vehiculosBD[indice].idCliente,
    idTipoVehiculo: idTipoVehiculo ? Number(idTipoVehiculo) : vehiculosBD[indice].idTipoVehiculo
  };

  return res.status(200).json({
    status: 'success',
    mensaje: 'Vehículo actualizado exitosamente.',
    data: vehiculosBD[indice]
  });
});

/**
 * 5. ELIMINAR UN VEHÍCULO
 * DELETE /api/vehiculos/:placa
 */
app.delete('/api/vehiculos/:placa', (req, res) => {
  const { placa } = req.params;
  const existe = vehiculosBD.find(v => v.placa.toUpperCase() === placa.toUpperCase());

  if (!existe) {
    return res.status(404).json({
      status: 'error',
      mensaje: `No se encontró el vehículo con placa: ${placa}`
    });
  }

  vehiculosBD = vehiculosBD.filter(v => v.placa.toUpperCase() !== placa.toUpperCase());

  return res.status(200).json({
    status: 'success',
    mensaje: `Vehículo con placa ${placa} eliminado del sistema.`
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`API REST ParkControl activa en http://localhost:${PORT}`);
});
/**
 * Servidor Integrado - ParkControl Backend API
 * Evidencia: GA8-220501096-AA1-EV01
 */

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Bases de datos simuladas en memoria
const usuariosBD = [];
let vehiculosBD = [
  { placa: 'ABC123', marca: 'Toyota', modelo: 'Corolla', color: 'Gris', idCliente: 101, idTipoVehiculo: 1 },
  { placa: 'XYZ789', marca: 'Yamaha', modelo: 'FZ25', color: 'Negro', idCliente: 102, idTipoVehiculo: 2 }
];

// --- MÓDULO DE AUTENTICACIÓN ---
app.post('/api/auth/register', (req, res) => {
  const { usuario, password } = req.body;
  if (!usuario || !password) {
    return res.status(400).json({ status: 'error', mensaje: 'Campos requeridos faltantes.' });
  }
  if (usuariosBD.find(u => u.usuario === usuario)) {
    return res.status(400).json({ status: 'error', mensaje: 'El usuario ya existe.' });
  }
  usuariosBD.push({ usuario, password });
  return res.status(201).json({ status: 'success', mensaje: 'Usuario registrado exitosamente.' });
});

app.post('/api/auth/login', (req, res) => {
  const { usuario, password } = req.body;
  const valido = usuariosBD.find(u => u.usuario === usuario && u.password === password);
  if (valido) {
    return res.status(200).json({ status: 'success', mensaje: 'Autenticación satisfactoria' });
  }
  return res.status(401).json({ status: 'error', mensaje: 'Error en la autenticación' });
});

// --- MÓDULO DE VEHÍCULOS (CRUD) ---
app.get('/api/vehiculos', (req, res) => {
  return res.status(200).json({ status: 'success', data: vehiculosBD });
});

app.post('/api/vehiculos', (req, res) => {
  const { placa, marca, modelo, color, idCliente, idTipoVehiculo } = req.body;
  if (!placa || !marca || !modelo || !color) {
    return res.status(400).json({ status: 'error', mensaje: 'Todos los campos son obligatorios.' });
  }
  if (vehiculosBD.find(v => v.placa.toUpperCase() === placa.toUpperCase())) {
    return res.status(400).json({ status: 'error', mensaje: 'Placa ya registrada.' });
  }
  const nuevo = { placa: placa.toUpperCase(), marca, modelo, color, idCliente: Number(idCliente) || 1, idTipoVehiculo: Number(idTipoVehiculo) || 1 };
  vehiculosBD.push(nuevo);
  return res.status(201).json({ status: 'success', mensaje: 'Vehículo registrado.', data: nuevo });
});

app.put('/api/vehiculos/:placa', (req, res) => {
  const { placa } = req.params;
  const index = vehiculosBD.findIndex(v => v.placa.toUpperCase() === placa.toUpperCase());
  if (index === -1) return res.status(404).json({ status: 'error', mensaje: 'Vehículo no encontrado.' });

  vehiculosBD[index] = { ...vehiculosBD[index], ...req.body };
  return res.status(200).json({ status: 'success', mensaje: 'Vehículo actualizado.', data: vehiculosBD[index] });
});

app.delete('/api/vehiculos/:placa', (req, res) => {
  const { placa } = req.params;
  vehiculosBD = vehiculosBD.filter(v => v.placa.toUpperCase() !== placa.toUpperCase());
  return res.status(200).json({ status: 'success', mensaje: 'Vehículo eliminado.' });
});

app.listen(PORT, () => console.log(`Servidor Integrado activo en http://localhost:${PORT}`));
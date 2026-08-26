/**
 * Servicio Web API REST - ParkControl
 * Evidencia: GA7-220501096-AA5-EV01
 * Descripción: Endpoints para registro e inicio de sesión de usuarios.
 */

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares para lectura de datos en formato JSON y peticiones de origen cruzado
app.use(cors());
app.use(express.json());

// Estructura de almacenamiento en memoria para usuarios
const usuariosBD = [];

/**
 * Servicio Web: Registro de Usuarios
 * Método: POST /api/auth/register
 * Recibe: { "usuario": "...", "password": "..." }
 */
app.post('/api/auth/register', (req, res) => {
  const { usuario, password } = req.body;

  // Validar presencia de credenciales
  if (!usuario || !password) {
    return res.status(400).json({
      status: 'error',
      mensaje: 'El usuario y la contraseña son campos requeridos.'
    });
  }

  // Comprobar si el usuario ya existe
  const usuarioExistente = usuariosBD.find(u => u.usuario === usuario);
  if (usuarioExistente) {
    return res.status(400).json({
      status: 'error',
      mensaje: 'El usuario ya existe en el sistema.'
    });
  }

  // Almacenar nuevo registro
  usuariosBD.push({ usuario, password });

  return res.status(201).json({
    status: 'success',
    mensaje: 'Usuario registrado exitosamente.'
  });
});

/**
 * Servicio Web: Inicio de Sesión / Autenticación
 * Método: POST /api/auth/login
 * Recibe: { "usuario": "...", "password": "..." }
 */
app.post('/api/auth/login', (req, res) => {
  const { usuario, password } = req.body;

  // Validar datos de entrada
  if (!usuario || !password) {
    return res.status(400).json({
      status: 'error',
      mensaje: 'Error en la autenticación'
    });
  }

  // Verificar coincidencia de credenciales
  const credencialesValidas = usuariosBD.find(
    u => u.usuario === usuario && u.password === password
  );

  // Respuesta de autenticación según resultado
  if (credencialesValidas) {
    return res.status(200).json({
      status: 'success',
      mensaje: 'Autenticación satisfactoria'
    });
  } else {
    return res.status(401).json({
      status: 'error',
      mensaje: 'Error en la autenticación'
    });
  }
});

// Iniciar servidor web
app.listen(PORT, () => {
  console.log(`Servicio Web corriendo en http://localhost:${PORT}`);
});
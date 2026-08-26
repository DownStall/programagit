<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>ParkControl - Sistema de Gestión de Parqueaderos</title>
    <style>
        body { font-family: Arial, sans-serif; background-color: #f4f6f9; margin: 0; padding: 40px; }
        .container { max-width: 800px; margin: 0 auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); text-align: center; }
        h1 { color: #1e3a8a; }
        p { color: #4b5563; font-size: 1.1em; }
        .btn { display: inline-block; margin: 15px 10px; padding: 12px 24px; background-color: #2563eb; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; }
        .btn:hover { background-color: #1d4ed8; }
        .footer { margin-top: 30px; font-size: 0.9em; color: #9ca3af; }
    </style>
</head>
<body>
    <div class="container">
        <h1>ParkControl Web</h1>
        <p>Módulo de Gestión de Vehículos con Servlets y JSP</p>
        <hr>
        <div>
            <a href="vehiculo?accion=listar" class="btn">Ver Lista de Vehículos (GET)</a>
            <a href="vehiculo?accion=nuevo" class="btn">Registrar Nuevo Vehículo (POST)</a>
        </div>
        <div class="footer">
            <p>SENA - Tecnólogo en Análisis y Desarrollo de Software (ADSO) | GA7-220501096-AA2-EV02</p>
        </div>
    </div>
</body>
</html>

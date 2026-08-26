<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ page import="com.parkcontrol.model.Vehiculo" %>
<%
    Vehiculo v = (Vehiculo) request.getAttribute("vehiculo");
    boolean esEdicion = (v != null);
%>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title><%= esEdicion ? "Editar Vehículo" : "Registrar Vehículo" %> - ParkControl</title>
    <style>
        body { font-family: Arial, sans-serif; background-color: #f4f6f9; padding: 40px; }
        .form-card { max-width: 500px; margin: 0 auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
        h2 { color: #1e3a8a; margin-bottom: 20px; }
        .form-group { margin-bottom: 15px; }
        label { display: block; margin-bottom: 5px; font-weight: bold; color: #374151; }
        input[type="text"], input[type="number"], select { width: 100%; padding: 10px; border: 1px solid #d1d5db; border-radius: 4px; box-sizing: border-box; }
        .btn-submit { width: 100%; background-color: #059669; color: white; padding: 12px; border: none; border-radius: 4px; font-size: 1em; cursor: pointer; font-weight: bold; }
        .btn-submit:hover { background-color: #047857; }
        .back-link { display: inline-block; margin-top: 15px; color: #2563eb; text-decoration: none; }
    </style>
</head>
<body>
    <div class="form-card">
        <h2><%= esEdicion ? "Actualizar Vehículo" : "Nuevo Registro de Vehículo" %></h2>
        
        <!-- Formulario HTML procesado por VehiculoServlet vía POST -->
        <form action="vehiculo" method="POST">
            <input type="hidden" name="esEdicion" value="<%= esEdicion %>">

            <div class="form-group">
                <label for="placa">Placa del Vehículo:</label>
                <input type="text" id="placa" name="placa" value="<%= esEdicion ? v.getPlaca() : "" %>" <%= esEdicion ? "readonly" : "required" %>>
            </div>

            <div class="form-group">
                <label for="marca">Marca:</label>
                <input type="text" id="marca" name="marca" value="<%= esEdicion ? v.getMarca() : "" %>" required>
            </div>

            <div class="form-group">
                <label for="modelo">Modelo:</label>
                <input type="text" id="modelo" name="modelo" value="<%= esEdicion ? v.getModelo() : "" %>" required>
            </div>

            <div class="form-group">
                <label for="color">Color:</label>
                <input type="text" id="color" name="color" value="<%= esEdicion ? v.getColor() : "" %>" required>
            </div>

            <div class="form-group">
                <label for="idCliente">ID Cliente:</label>
                <input type="number" id="idCliente" name="idCliente" value="<%= esEdicion ? v.getIdCliente() : "1" %>" required>
            </div>

            <div class="form-group">
                <label for="idTipoVehiculo">Tipo de Vehículo:</label>
                <select id="idTipoVehiculo" name="idTipoVehiculo">
                    <option value="1" <%= (esEdicion && v.getIdTipoVehiculo() == 1) ? "selected" : "" %>>Automóvil</option>
                    <option value="2" <%= (esEdicion && v.getIdTipoVehiculo() == 2) ? "selected" : "" %>>Motocicleta</option>
                </select>
            </div>

            <button type="submit" class="btn-submit"><%= esEdicion ? "Guardar Cambios" : "Registrar Vehículo" %></button>
        </form>

        <a href="vehiculo?accion=listar" class="back-link">&larr; Volver al Listado</a>
    </div>
</body>
</html>

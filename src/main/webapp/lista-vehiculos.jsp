<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ page import="java.util.List" %>
<%@ page import="com.parkcontrol.model.Vehiculo" %>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Lista de Vehículos - ParkControl</title>
    <style>
        body { font-family: Arial, sans-serif; background-color: #f4f6f9; padding: 40px; }
        .table-container { max-width: 900px; margin: 0 auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
        h2 { color: #1e3a8a; float: left; margin: 0 0 20px 0; }
        .btn-add { float: right; background-color: #2563eb; color: white; padding: 10px 18px; text-decoration: none; border-radius: 5px; font-weight: bold; }
        table { width: 100%; border-collapse: collapse; clear: both; margin-top: 15px; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #e5e7eb; }
        th { background-color: #f3f4f6; color: #374151; }
        tr:hover { background-color: #f9fafb; }
        .action-link { text-decoration: none; font-weight: bold; margin-right: 10px; }
        .edit { color: #d97706; }
        .delete { color: #dc2626; }
    </style>
</head>
<body>
    <div class="table-container">
        <h2>Vehículos Registrados</h2>
        <a href="vehiculo?accion=nuevo" class="btn-add">+ Registrar Vehículo</a>

        <table>
            <thead>
                <tr>
                    <th>Placa</th>
                    <th>Marca</th>
                    <th>Modelo</th>
                    <th>Color</th>
                    <th>Cliente ID</th>
                    <th>Tipo ID</th>
                    <th>Acciones (GET)</th>
                </tr>
            </thead>
            <tbody>
                <%
                    List<Vehiculo> lista = (List<Vehiculo>) request.getAttribute("listaVehiculos");
                    if (lista != null && !lista.isEmpty()) {
                        for (Vehiculo v : lista) {
                %>
                <tr>
                    <td><%= v.getPlaca() %></td>
                    <td><%= v.getMarca() %></td>
                    <td><%= v.getModelo() %></td>
                    <td><%= v.getColor() %></td>
                    <td><%= v.getIdCliente() %></td>
                    <td><%= v.getIdTipoVehiculo() %></td>
                    <td>
                        <a href="vehiculo?accion=editar&placa=<%= v.getPlaca() %>" class="action-link edit">Editar</a>
                        <a href="vehiculo?accion=eliminar&placa=<%= v.getPlaca() %>" class="action-link delete" onclick="return confirm('¿Seguro que deseas eliminar este vehículo?');">Eliminar</a>
                    </td>
                </tr>
                <%
                        }
                    } else {
                %>
                <tr>
                    <td colspan="7" style="text-align: center; color: #6b7280;">No hay vehículos registrados en la base de datos.</td>
                </tr>
                <%
                    }
                %>
            </tbody>
        </table>

        <p style="margin-top: 20px;"><a href="index.jsp" style="color: #2563eb; text-decoration: none;">&larr; Volver al Menú Principal</a></p>
    </div>
</body>
</html>

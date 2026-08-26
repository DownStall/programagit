package com.parkcontrol.dao;

import com.parkcontrol.config.ConexionBD;
import com.parkcontrol.model.Vehiculo;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class VehiculoDAO {

    private static final String SQL_INSERT = "INSERT INTO vehiculo (placa, marca, modelo, color, id_cliente, id_tipo_vehiculo) VALUES (?, ?, ?, ?, ?, ?)";
    private static final String SQL_SELECT_ALL = "SELECT * FROM vehiculo";
    private static final String SQL_SELECT_BY_PLACA = "SELECT * FROM vehiculo WHERE placa = ?";
    private static final String SQL_UPDATE = "UPDATE vehiculo SET marca = ?, modelo = ?, color = ?, id_cliente = ?, id_tipo_vehiculo = ? WHERE placa = ?";
    private static final String SQL_DELETE = "DELETE FROM vehiculo WHERE placa = ?";

    public boolean registrarVehiculo(Vehiculo vehiculo) {
        try (Connection conn = ConexionBD.obtenerConexion();
             PreparedStatement stmt = conn.prepareStatement(SQL_INSERT)) {

            stmt.setString(1, vehiculo.getPlaca());
            stmt.setString(2, vehiculo.getMarca());
            stmt.setString(3, vehiculo.getModelo());
            stmt.setString(4, vehiculo.getColor());
            stmt.setInt(5, vehiculo.getIdCliente());
            stmt.setInt(6, vehiculo.getIdTipoVehiculo());

            return stmt.executeUpdate() > 0;
        } catch (SQLException e) {
            System.err.println("Error al registrar vehiculo: " + e.getMessage());
            return false;
        }
    }

    public List<Vehiculo> listarVehiculos() {
        List<Vehiculo> lista = new ArrayList<>();
        try (Connection conn = ConexionBD.obtenerConexion();
             PreparedStatement stmt = conn.prepareStatement(SQL_SELECT_ALL);
             ResultSet rs = stmt.executeQuery()) {

            while (rs.next()) {
                lista.add(new Vehiculo(
                        rs.getString("placa"),
                        rs.getString("marca"),
                        rs.getString("modelo"),
                        rs.getString("color"),
                        rs.getInt("id_cliente"),
                        rs.getInt("id_tipo_vehiculo")
                ));
            }
        } catch (SQLException e) {
            System.err.println("Error al listar vehiculos: " + e.getMessage());
        }
        return lista;
    }

    public Vehiculo buscarPorPlaca(String placa) {
        try (Connection conn = ConexionBD.obtenerConexion();
             PreparedStatement stmt = conn.prepareStatement(SQL_SELECT_BY_PLACA)) {

            stmt.setString(1, placa);
            try (ResultSet rs = stmt.executeQuery()) {
                if (rs.next()) {
                    return new Vehiculo(
                            rs.getString("placa"),
                            rs.getString("marca"),
                            rs.getString("modelo"),
                            rs.getString("color"),
                            rs.getInt("id_cliente"),
                            rs.getInt("id_tipo_vehiculo")
                    );
                }
            }
        } catch (SQLException e) {
            System.err.println("Error al buscar vehiculo: " + e.getMessage());
        }
        return null;
    }

    public boolean actualizarVehiculo(Vehiculo vehiculo) {
        try (Connection conn = ConexionBD.obtenerConexion();
             PreparedStatement stmt = conn.prepareStatement(SQL_UPDATE)) {

            stmt.setString(1, vehiculo.getMarca());
            stmt.setString(2, vehiculo.getModelo());
            stmt.setString(3, vehiculo.getColor());
            stmt.setInt(4, vehiculo.getIdCliente());
            stmt.setInt(5, vehiculo.getIdTipoVehiculo());
            stmt.setString(6, vehiculo.getPlaca());

            return stmt.executeUpdate() > 0;
        } catch (SQLException e) {
            System.err.println("Error al actualizar vehiculo: " + e.getMessage());
            return false;
        }
    }

    public boolean eliminarVehiculo(String placa) {
        try (Connection conn = ConexionBD.obtenerConexion();
             PreparedStatement stmt = conn.prepareStatement(SQL_DELETE)) {

            stmt.setString(1, placa);
            return stmt.executeUpdate() > 0;
        } catch (SQLException e) {
            System.err.println("Error al eliminar vehiculo: " + e.getMessage());
            return false;
        }
    }
}

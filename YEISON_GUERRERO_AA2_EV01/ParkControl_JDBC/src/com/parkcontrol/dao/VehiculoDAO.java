package com.parkcontrol.dao;

import com.parkcontrol.config.ConexionBD;
import com.parkcontrol.model.Vehiculo;
import java.sql.Connection; 
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

/**
 * Objeto de Acceso a Datos (DAO) para realizar operaciones CRUD en la tabla 'vehiculo' mediante JDBC.
 */
public class VehiculoDAO {

    // Sentencias SQL preparadas
    private static final String SQL_INSERT = "INSERT INTO vehiculo (placa, marca, modelo, color, id_cliente, id_tipo_vehiculo) VALUES (?, ?, ?, ?, ?, ?)";
    private static final String SQL_SELECT_ALL = "SELECT placa, marca, modelo, color, id_cliente, id_tipo_vehiculo FROM vehiculo";
    private static final String SQL_SELECT_BY_PLACA = "SELECT placa, marca, modelo, color, id_cliente, id_tipo_vehiculo FROM vehiculo WHERE placa = ?";
    private static final String SQL_UPDATE = "UPDATE vehiculo SET marca = ?, modelo = ?, color = ?, id_cliente = ?, id_tipo_vehiculo = ? WHERE placa = ?";
    private static final String SQL_DELETE = "DELETE FROM vehiculo WHERE placa = ?";

    /**
     * Inserta un nuevo vehículo en la base de datos (CREATE).
     */
    public boolean registrarVehiculo(Vehiculo vehiculo) {
        Connection conn = null;
        PreparedStatement stmt = null;

        try {
            conn = ConexionBD.obtenerConexion();
            stmt = conn.prepareStatement(SQL_INSERT);

            stmt.setString(1, vehiculo.getPlaca());
            stmt.setString(2, vehiculo.getMarca());
            stmt.setString(3, vehiculo.getModelo());
            stmt.setString(4, vehiculo.getColor());
            stmt.setInt(5, vehiculo.getIdCliente());
            stmt.setInt(6, vehiculo.getIdTipoVehiculo());

            int filasAfectadas = stmt.executeUpdate();
            return filasAfectadas > 0;

        } catch (SQLException e) {
            System.err.println("Error al registrar vehículo: " + e.getMessage());
            return false;
        } finally {
            cerrarRecursos(stmt, conn);
        }
    }

    /**
     * Consulta todos los vehículos registrados (READ ALL).
     */
    public List<Vehiculo> listarVehiculos() {
        List<Vehiculo> lista = new ArrayList<>();
        Connection conn = null;
        PreparedStatement stmt = null;
        ResultSet rs = null;

        try {
            conn = ConexionBD.obtenerConexion();
            stmt = conn.prepareStatement(SQL_SELECT_ALL);
            rs = stmt.executeQuery();

            while (rs.next()) {
                Vehiculo vehiculo = new Vehiculo();
                vehiculo.setPlaca(rs.getString("placa"));
                vehiculo.setMarca(rs.getString("marca"));
                vehiculo.setModelo(rs.getString("modelo"));
                vehiculo.setColor(rs.getString("color"));
                vehiculo.setIdCliente(rs.getInt("id_cliente"));
                vehiculo.setIdTipoVehiculo(rs.getInt("id_tipo_vehiculo"));

                lista.add(vehiculo);
            }

        } catch (SQLException e) {
            System.err.println("Error al listar vehículos: " + e.getMessage());
        } finally {
            cerrarRecursos(rs, stmt, conn);
        }

        return lista;
    }

    /**
     * Consulta un vehículo por su número de placa (READ BY ID).
     */
    public Vehiculo buscarPorPlaca(String placa) {
        Vehiculo vehiculo = null;
        Connection conn = null;
        PreparedStatement stmt = null;
        ResultSet rs = null;

        try {
            conn = ConexionBD.obtenerConexion();
            stmt = conn.prepareStatement(SQL_SELECT_BY_PLACA);
            stmt.setString(1, placa);
            rs = stmt.executeQuery();

            if (rs.next()) {
                vehiculo = new Vehiculo();
                vehiculo.setPlaca(rs.getString("placa"));
                vehiculo.setMarca(rs.getString("marca"));
                vehiculo.setModelo(rs.getString("modelo"));
                vehiculo.setColor(rs.getString("color"));
                vehiculo.setIdCliente(rs.getInt("id_cliente"));
                vehiculo.setIdTipoVehiculo(rs.getInt("id_tipo_vehiculo"));
            }

        } catch (SQLException e) {
            System.err.println("Error al buscar vehículo por placa: " + e.getMessage());
        } finally {
            cerrarRecursos(rs, stmt, conn);
        }

        return vehiculo;
    }

    /**
     * Actualiza los datos de un vehículo existente (UPDATE).
     */
    public boolean actualizarVehiculo(Vehiculo vehiculo) {
        Connection conn = null;
        PreparedStatement stmt = null;

        try {
            conn = ConexionBD.obtenerConexion();
            stmt = conn.prepareStatement(SQL_UPDATE);

            stmt.setString(1, vehiculo.getMarca());
            stmt.setString(2, vehiculo.getModelo());
            stmt.setString(3, vehiculo.getColor());
            stmt.setInt(4, vehiculo.getIdCliente());
            stmt.setInt(5, vehiculo.getIdTipoVehiculo());
            stmt.setString(6, vehiculo.getPlaca());

            int filasAfectadas = stmt.executeUpdate();
            return filasAfectadas > 0;

        } catch (SQLException e) {
            System.err.println("Error al actualizar vehículo: " + e.getMessage());
            return false;
        } finally {
            cerrarRecursos(stmt, conn);
        }
    }

    /**
     * Elimina un vehículo por su placa (DELETE).
     */
    public boolean eliminarVehiculo(String placa) {
        Connection conn = null;
        PreparedStatement stmt = null;

        try {
            conn = ConexionBD.obtenerConexion();
            stmt = conn.prepareStatement(SQL_DELETE);
            stmt.setString(1, placa);

            int filasAfectadas = stmt.executeUpdate();
            return filasAfectadas > 0;

        } catch (SQLException e) {
            System.err.println("Error al eliminar vehículo: " + e.getMessage());
            return false;
        } finally {
            cerrarRecursos(stmt, conn);
        }
    }

    // Métodos auxiliares para cerrar recursos
    private void cerrarRecursos(Statement stmt, Connection conn) {
        cerrarRecursos(null, stmt, conn);
    }

    private void cerrarRecursos(ResultSet rs, Statement stmt, Connection conn) {
        try {
            if (rs != null) rs.close();
            if (stmt != null) stmt.close();
            if (conn != null) conn.close();
        } catch (SQLException e) {
            System.err.println("Error al cerrar recursos JDBC: " + e.getMessage());
        }
    }
}

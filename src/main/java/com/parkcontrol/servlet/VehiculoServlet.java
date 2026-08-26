package com.parkcontrol.servlet;

import com.parkcontrol.dao.VehiculoDAO;
import com.parkcontrol.model.Vehiculo;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.List;
/**
 * Servlet Web para gestionar las peticiones HTTP GET y POST del módulo de Vehículos.
 */
@WebServlet("/vehiculo")
public class VehiculoServlet extends HttpServlet {

    private static final long serialVersionUID = 1L;
    private VehiculoDAO vehiculoDAO;

    @Override
    public void init() throws ServletException {
        this.vehiculoDAO = new VehiculoDAO();
    }

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {

        String accion = request.getParameter("accion");
        if (accion == null) {
            accion = "listar";
        }

        switch (accion) {
            case "nuevo":
                request.getRequestDispatcher("formulario-vehiculo.jsp").forward(request, response);
                break;

            case "editar":
                String placaEditar = request.getParameter("placa");
                Vehiculo vExistente = vehiculoDAO.buscarPorPlaca(placaEditar);
                request.setAttribute("vehiculo", vExistente);
                request.getRequestDispatcher("formulario-vehiculo.jsp").forward(request, response);
                break;

            case "eliminar":
                String placaEliminar = request.getParameter("placa");
                vehiculoDAO.eliminarVehiculo(placaEliminar);
                response.sendRedirect("vehiculo?accion=listar");
                break;

            case "listar":
            default:
                List<Vehiculo> listaVehiculos = vehiculoDAO.listarVehiculos();
                request.setAttribute("listaVehiculos", listaVehiculos);
                request.getRequestDispatcher("lista-vehiculos.jsp").forward(request, response);
                break;
        }
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {

        request.setCharacterEncoding("UTF-8");

        String placa = request.getParameter("placa");
        String marca = request.getParameter("marca");
        String modelo = request.getParameter("modelo");
        String color = request.getParameter("color");
        int idCliente = Integer.parseInt(request.getParameter("idCliente"));
        int idTipoVehiculo = Integer.parseInt(request.getParameter("idTipoVehiculo"));
        String esEdicion = request.getParameter("esEdicion");

        Vehiculo vehiculo = new Vehiculo(placa, marca, modelo, color, idCliente, idTipoVehiculo);

        if ("true".equals(esEdicion)) {
            vehiculoDAO.actualizarVehiculo(vehiculo);
        } else {
            vehiculoDAO.registrarVehiculo(vehiculo);
        }

        response.sendRedirect("vehiculo?accion=listar");
    }
}
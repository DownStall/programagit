package com.parkcontrol.main;

import com.parkcontrol.dao.VehiculoDAO;
import com.parkcontrol.model.Vehiculo;
import java.util.List;


/**
 * Clase principal para probar y ejecutar las operaciones CRUD mediante JDBC en ParkControl.
 */
public class Main {

    public static void main(String[] args) {
        System.out.println("==================================================");
        System.out.println("      PARKCONTROL - MÓDULO JDBC DE VEHÍCULOS     ");
        System.out.println("==================================================\n");

        VehiculoDAO vehiculoDAO = new VehiculoDAO();

        // 1. INSERCIÓN (CREATE)
        System.out.println(">>> 1. REGISTRANDO NUEVO VEHÍCULO...");
        Vehiculo nuevoVehiculo = new Vehiculo("ABC-1234", "Toyota", "Corolla", "Gris", 1, 1);
        boolean insertado = vehiculoDAO.registrarVehiculo(nuevoVehiculo);
        System.out.println("Resultado de inserción: " + (insertado ? "EXITOSO" : "FALLIDO"));

        // 2. CONSULTA GENERAL (READ ALL)
        System.out.println("\n>>> 2. CONSULTANDO TODOS LOS VEHÍCULOS REGISTRADOS...");
        List<Vehiculo> listaVehiculos = vehiculoDAO.listarVehiculos();
        for (Vehiculo v : listaVehiculos) {
            System.out.println(" - " + v);
        }

        // 3. CONSULTA POR PLACA (READ BY ID)
        System.out.println("\n>>> 3. BUSCANDO VEHÍCULO CON PLACA 'ABC-1234'...");
        Vehiculo vehiculoBuscado = vehiculoDAO.buscarPorPlaca("ABC-1234");
        if (vehiculoBuscado != null) {
            System.out.println("Vehículo encontrado: " + vehiculoBuscado);
        } else {
            System.out.println("Vehículo no encontrado.");
        }

        // 4. ACTUALIZACIÓN (UPDATE)
        System.out.println("\n>>> 4. ACTUALIZANDO COLOR Y MODELO DEL VEHÍCULO...");
        if (vehiculoBuscado != null) {
            vehiculoBuscado.setColor("Negro Metalizado");
            vehiculoBuscado.setModelo("2024");
            boolean actualizado = vehiculoDAO.actualizarVehiculo(vehiculoBuscado);
            System.out.println("Resultado de actualización: " + (actualizado ? "EXITOSO" : "FALLIDO"));
        }

        // Verificar cambio
        Vehiculo vehiculoModificado = vehiculoDAO.buscarPorPlaca("ABC-1234");
        System.out.println("Estado después de actualizar: " + vehiculoModificado);

        // 5. ELIMINACIÓN (DELETE)
        System.out.println("\n>>> 5. ELIMINANDO VEHÍCULO 'ABC-1234'...");
        boolean eliminado = vehiculoDAO.eliminarVehiculo("ABC-1234");
        System.out.println("Resultado de eliminación: " + (eliminado ? "EXITOSO" : "FALLIDO"));

        System.out.println("\n==================================================");
        System.out.println("      DEMOSTRACIÓN CRUD FINALIZADA      ");
        System.out.println("==================================================");
    }
}

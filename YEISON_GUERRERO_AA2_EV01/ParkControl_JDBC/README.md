# ParkControl - Módulo JDBC Java

## Descripción
Este proyecto corresponde a la codificación del módulo Java con conexión JDBC a MySQL para el sistema de gestión de parqueaderos **ParkControl**, dando cumplimiento a la evidencia **GA7-220501096-AA2-EV01**.

## Estructura del Código
- `com.parkcontrol.config`: Gestión de la conexión JDBC (`ConexionBD.java`).
- `com.parkcontrol.model`: Entidades de dominio (`Vehiculo.java`).
- `com.parkcontrol.dao`: Capa de acceso a datos CRUD (`VehiculoDAO.java`).
- `com.parkcontrol.main`: Ejecución interactiva de pruebas (`Main.java`).

## Operaciones CRUD Implementadas
1. **Inserción (CREATE):** `registrarVehiculo(Vehiculo vehiculo)`
2. **Consulta (READ):** `listarVehiculos()` y `buscarPorPlaca(String placa)`
3. **Actualización (UPDATE):** `actualizarVehiculo(Vehiculo vehiculo)`
4. **Eliminación (DELETE):** `eliminarVehiculo(String placa)`

## Instrucciones de Ejecución
1. Importar el archivo `schema.sql` en MySQL Workbench.
2. Asegurar que MySQL esté ejecutándose en `localhost:3306`.
3. Agregar el driver `mysql-connector-j.jar` al classpath de Java.
4. Compilar y ejecutar la clase `com.parkcontrol.main.Main`.

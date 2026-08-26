# ParkControl - Módulo Web (Servlets & JSP)

## Descripción
Proyecto Web desarrollado en Java con Servlets y JavaServer Pages (JSP) para la gestión de parqueaderos **ParkControl**, dando cumplimiento a la evidencia **GA7-220501096-AA2-EV02**.

## Requerimientos Cumplidos
- **Formularios HTML:** Interfaz gráfica para captura y manipulación de datos (`formulario-vehiculo.jsp`).
- **Métodos GET y POST:** `doGet()` para navegación, listado, edición y borrado; `doPost()` para inserción y actualización segura de datos.
- **Elementos JSP:** Uso de expresiones JSP, scriptlets, objetos implícitos (`request`, `response`) y despacho de peticiones (`RequestDispatcher`).
- **Persistencia JDBC:** Conexión relacional MySQL mediante la capa DAO (`VehiculoDAO.java`).

## Instrucciones de Despliegue
1. Ejecutar `schema.sql` en MySQL Server para crear la base de datos `parkcontrol`.
2. Importar el proyecto en Apache Tomcat / Eclipse / VS Code.
3. Desplegar la aplicación e ingresar a `http://localhost:8080/ParkControl_Web/index.jsp`.

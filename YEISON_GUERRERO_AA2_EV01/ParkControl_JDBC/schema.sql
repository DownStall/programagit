-- ======================================================
-- SCRIPT DE BASE DE DATOS PARKCONTROL
-- Evidencia: GA7-220501096-AA2-EV01
-- Aprendiz: Yeison Andrés Guerrero Vargas
-- =====================================================?

CREATE DATABASE IF NOT EXISTS parkcontrol;
USE parkcontrol;

-- Tabla: cliente
CREATE TABLE IF NOT EXISTS cliente (
    id_cliente INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(60) NOT NULL,
    apellido VARCHAR(60) NOT NULL,
    documento VARCHAR(20) NOT NULL UNIQUE,
    telefono VARCHAR(15) NOT NULL,
    correo VARCHAR(80) UNIQUE
);

-- Tabla: tipo_vehiculo
CREATE TABLE IF NOT EXISTS tipo_vehiculo (
    id_tipo_vehiculo INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(30) NOT NULL UNIQUE,
    tarifa_hora DECIMAL(10,2) NOT NULL
);

-- Tabla: vehiculo
CREATE TABLE IF NOT EXISTS vehiculo (
    placa VARCHAR(10) PRIMARY KEY,
    marca VARCHAR(40) NOT NULL,
    modelo VARCHAR(20) NOT NULL,
    color VARCHAR(20) NOT NULL,
    id_cliente INT NOT NULL,
    id_tipo_vehiculo INT NOT NULL,
    FOREIGN KEY (id_cliente) REFERENCES cliente(id_cliente),
    FOREIGN KEY (id_tipo_vehiculo) REFERENCES tipo_vehiculo(id_tipo_vehiculo)
);

-- Datos iniciales de prueba
INSERT INTO cliente (id_cliente, nombre, apellido, documento, telefono, correo) 
VALUES (1, 'Juan', 'Pérez', '1090123456', '3001234567', 'juan.perez@email.com')
ON DUPLICATE KEY UPDATE id_cliente=id_cliente;

INSERT INTO tipo_vehiculo (id_tipo_vehiculo, nombre, tarifa_hora) 
VALUES (1, 'Automóvil', 15.00), (2, 'Motocicleta', 10.00)
ON DUPLICATE KEY UPDATE id_tipo_vehiculo=id_tipo_vehiculo;

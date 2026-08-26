package com.parkcontrol.model;

import java.io.Serializable;

public class Vehiculo implements Serializable {

    private static final long serialVersionUID = 1L;

    private String placa;
    private String marca;
    private String modelo;
    private String color;
    private int idCliente;
    private int idTipoVehiculo;

    public Vehiculo() {
    }

    public Vehiculo(String placa, String marca, String modelo, String color, int idCliente, int idTipoVehiculo) {
        this.placa = placa;
        this.marca = marca;
        this.modelo = modelo;
        this.color = color;
        this.idCliente = idCliente;
        this.idTipoVehiculo = idTipoVehiculo;
    }

    public String getPlaca() { return placa; }
    public void setPlaca(String placa) { this.placa = placa; }

    public String getMarca() { return marca; }
    public void setMarca(String marca) { this.marca = marca; }

    public String getModelo() { return modelo; }
    public void setModelo(String modelo) { this.modelo = modelo; }

    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }

    public int getIdCliente() { return idCliente; }
    public void setIdCliente(int idCliente) { this.idCliente = idCliente; }

    public int getIdTipoVehiculo() { return idTipoVehiculo; }
    public void setIdTipoVehiculo(int idTipoVehiculo) { this.idTipoVehiculo = idTipoVehiculo; }
}

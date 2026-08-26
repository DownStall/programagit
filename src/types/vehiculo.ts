/**
 * Interface que define la estructura del objeto Vehículo en ParkControl
 */
export interface Vehiculo {
  placa: string;
  marca: string;
  modelo: string;
  color: string;
  idCliente: number;
  idTipoVehiculo: number;
}
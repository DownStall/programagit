export interface Bahia {
  id: string;
  codigo: string;
  tipo: 'Auto' | 'Moto';
  estado: 'DISPONIBLE' | 'OCUPADO';
  placaActual?: string;
  horaIngreso?: string;
}

export interface FacturaCobro {
  id: number;
  placa: string;
  tiempoMinutos: number;
  total: number;
  metodoPago: 'Efectivo' | 'Nequi' | 'Tarjeta';
  fecha: string;
}

export interface TurnoCaja {
  activo: boolean;
  operador: string;
  montoInicial: number;
  horaApertura: string;
}
import React from 'react';
import { Vehiculo } from '../../types/vehiculo';

interface Props {
  vehiculos: Vehiculo[];
  onEditar: (vehiculo: Vehiculo) => void;
  onEliminar: (placa: string) => void;
}

/**
 * Componente para renderizar la tabla dinámica de vehículos.
 */
export const VehiculoTable: React.FC<Props> = ({ vehiculos, onEditar, onEliminar }) => {
  return (
    <div className="table-responsive bg-white p-3 rounded shadow-sm">
      <h3 className="h5 mb-3">Vehículos Registrados en Sistema</h3>
      {vehiculos.length === 0 ? (
        <p className="text-muted">No hay vehículos registrados actualmente.</p>
      ) : (
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>Placa</th>
              <th>Marca</th>
              <th>Modelo</th>
              <th>Color</th>
              <th>Cliente ID</th>
              <th>Tipo ID</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {vehiculos.map((v) => (
              <tr key={v.placa}>
                <td><strong>{v.placa}</strong></td>
                <td>{v.marca}</td>
                <td>{v.modelo}</td>
                <td>{v.color}</td>
                <td>{v.idCliente}</td>
                <td>{v.idTipoVehiculo}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-warning me-2"
                    onClick={() => onEditar(v)}
                  >
                    Editar
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => onEliminar(v.placa)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
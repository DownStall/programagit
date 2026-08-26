import React, { useState, useEffect } from 'react';
import { Vehiculo } from '../types/vehiculo';

interface Props {
  onGuardar: (vehiculo: Vehiculo, esEdicion: boolean) => void;
  vehiculoEditar: Vehiculo | null;
  onCancelarEdicion: () => void;
}

/**
 * Componente de formulario controlado para crear y editar vehículos.
 */
export const VehiculoForm: React.FC<Props> = ({ onGuardar, vehiculoEditar, onCancelarEdicion }) => {
  const [formData, setFormData] = useState<Vehiculo>({
    placa: '',
    marca: '',
    modelo: '',
    color: '',
    idCliente: 1,
    idTipoVehiculo: 1,
  });

  useEffect(() => {
    if (vehiculoEditar) {
      setFormData(vehiculoEditar);
    } else {
      setFormData({ placa: '', marca: '', modelo: '', color: '', idCliente: 1, idTipoVehiculo: 1 });
    }
  }, [vehiculoEditar]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'idCliente' || name === 'idTipoVehiculo' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.placa || !formData.marca || !formData.modelo || !formData.color) {
      alert('Por favor complete todos los campos obligatorios.');
      return;
    }
    onGuardar(formData, !!vehiculoEditar);
    setFormData({ placa: '', marca: '', modelo: '', color: '', idCliente: 1, idTipoVehiculo: 1 });
  };

  return (
    <div className="card shadow-sm p-4 mb-4 bg-white rounded">
      <h3 className="h5 mb-3">{vehiculoEditar ? 'Editar Vehículo' : 'Registrar Nuevo Vehículo'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label">Placa:</label>
            <input
              type="text"
              name="placa"
              className="form-control"
              value={formData.placa}
              onChange={handleChange}
              disabled={!!vehiculoEditar}
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Marca:</label>
            <input
              type="text"
              name="marca"
              className="form-control"
              value={formData.marca}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Modelo:</label>
            <input
              type="text"
              name="modelo"
              className="form-control"
              value={formData.modelo}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Color:</label>
            <input
              type="text"
              name="color"
              className="form-control"
              value={formData.color}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">ID Cliente:</label>
            <input
              type="number"
              name="idCliente"
              className="form-control"
              value={formData.idCliente}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Tipo de Vehículo:</label>
            <select
              name="idTipoVehiculo"
              className="form-select"
              value={formData.idTipoVehiculo}
              onChange={handleChange}
            >
              <option value={1}>Automóvil</option>
              <option value={2}>Motocicleta</option>
              <option value={3}>Camioneta</option>
            </select>
          </div>
        </div>
        <div className="mt-4 d-flex gap-2">
          <button type="submit" className="btn btn-primary">
            {vehiculoEditar ? 'Actualizar' : 'Guardar Vehículo'}
          </button>
          {vehiculoEditar && (
            <button type="button" className="btn btn-secondary" onClick={onCancelarEdicion}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
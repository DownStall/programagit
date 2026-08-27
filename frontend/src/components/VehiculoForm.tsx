import React, { useState, useEffect } from 'react';
import { Vehiculo } from '../types/vehiculo';

interface VehiculoFormProps {
  onGuardar: (vehiculo: Vehiculo, esEdicion: boolean) => void;
  vehiculoEditar: Vehiculo | null;
  onCancelarEdicion: () => void;
}

export const VehiculoForm: React.FC<VehiculoFormProps> = ({
  onGuardar,
  vehiculoEditar,
  onCancelarEdicion,
}) => {
  const [form, setForm] = useState<Vehiculo>({
    placa: '',
    marca: '',
    modelo: '',
    color: '',
    idCliente: 101,
    idTipoVehiculo: 1,
  });

  useEffect(() => {
    if (vehiculoEditar) {
      setForm(vehiculoEditar);
    } else {
      setForm({
        placa: '',
        marca: '',
        modelo: '',
        color: '',
        idCliente: 101,
        idTipoVehiculo: 1,
      });
    }
  }, [vehiculoEditar]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGuardar(form, !!vehiculoEditar);
    if (!vehiculoEditar) {
      setForm({
        placa: '',
        marca: '',
        modelo: '',
        color: '',
        idCliente: 101,
        idTipoVehiculo: 1,
      });
    }
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">
          {vehiculoEditar ? 'Editar Vehículo' : 'Registrar Nuevo Vehículo'}
        </h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-bold">Placa</label>
              <input
                type="text"
                name="placa"
                className="form-control"
                value={form.placa}
                onChange={handleChange}
                disabled={!!vehiculoEditar}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-bold">Marca</label>
              <input
                type="text"
                name="marca"
                className="form-control"
                value={form.marca}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-bold">Modelo</label>
              <input
                type="text"
                name="modelo"
                className="form-control"
                value={form.modelo}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-bold">Color</label>
              <input
                type="text"
                name="color"
                className="form-control"
                value={form.color}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mt-4 d-flex gap-2">
            <button type="submit" className="btn btn-success">
              {vehiculoEditar ? 'Actualizar' : 'Guardar'}
            </button>
            {vehiculoEditar && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onCancelarEdicion}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { VehiculoForm } from './components/VehiculoForm';
import { VehiculoTable } from './components/VehiculoTable';
import { ControlParqueadero } from './components/ControlParqueadero';
import { Vehiculo } from './types/vehiculo';

interface AlertaEstado {
  tipo: 'success' | 'danger' | 'warning' | 'info';
  mensaje: string;
}

const VEHICULOS_DEFAULT: Vehiculo[] = [
  { placa: 'ABC123', marca: 'Toyota', modelo: 'Corolla', color: 'Gris', idCliente: 101, idTipoVehiculo: 1 },
  { placa: 'XYZ789', marca: 'Yamaha', modelo: 'FZ25', color: 'Negro', idCliente: 102, idTipoVehiculo: 2 },
];

export const App: React.FC = () => {
  const [tabActiva, setTabActiva] = useState<'control' | 'vehiculos'>('control');

  // Cargar datos persistentes de localStorage
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>(() => {
    const datosGuardados = localStorage.getItem('parkcontrol_vehiculos');
    return datosGuardados ? JSON.parse(datosGuardados) : VEHICULOS_DEFAULT;
  });

  // Estado para controlar si estamos editando un vehículo
  const [vehiculoEditar, setVehiculoEditar] = useState<Vehiculo | null>(null);

  // Estado para mostrar alertas dinámicas en pantalla
  const [alerta, setAlerta] = useState<AlertaEstado | null>(null);

  // Guardar en localStorage cada vez que cambie la lista de vehículos
  useEffect(() => {
    localStorage.setItem('parkcontrol_vehiculos', JSON.stringify(vehiculos));
  }, [vehiculos]);

  // Función para mostrar alertas con cierre automático
  const dispararAlerta = (tipo: 'success' | 'danger' | 'warning' | 'info', mensaje: string) => {
    setAlerta({ tipo, mensaje });
    setTimeout(() => {
      setAlerta(null);
    }, 4000);
  };

  // Lógica para GUARDAR (Crear nuevo o Actualizar existente)
  const handleGuardarVehiculo = (vehiculoForm: Vehiculo) => {
    const placaNormalizada = vehiculoForm.placa.trim().toUpperCase();

    if (vehiculoEditar) {
      // ACTUALIZAR VEHÍCULO EXISTENTE
      setVehiculos(prev =>
        prev.map(v => (v.placa === vehiculoEditar.placa ? { ...vehiculoForm, placa: placaNormalizada } : v))
      );
      setVehiculoEditar(null);
      dispararAlerta('info', `✅ Vehículo con placa ${placaNormalizada} actualizado exitosamente.`);
    } else {
      // VALIDAR PLACA DUPLICADA AL CREAR
      const yaExiste = vehiculos.some(v => v.placa.toUpperCase() === placaNormalizada);
      if (yaExiste) {
        dispararAlerta('danger', `⚠️ Error: La placa ${placaNormalizada} ya se encuentra registrada en el sistema.`);
        return;
      }

      // GUARDAR NUEVO VEHÍCULO
      const nuevo: Vehiculo = { ...vehiculoForm, placa: placaNormalizada };
      setVehiculos(prev => [nuevo, ...prev]);
      dispararAlerta('success', `🎉 Vehículo ${placaNormalizada} registrado con éxito en el sistema.`);
    }
  };

  // Preparar edición
  const handleEditar = (v: Vehiculo) => {
    setVehiculoEditar(v);
    dispararAlerta('warning', `📝 Modo edición activado para el vehículo con placa ${v.placa}.`);
    // Asegurar que estamos en la pestaña de vehículos para ver el formulario
    setTabActiva('vehiculos');
  };

  // Cancelar edición
  const handleCancelarEdicion = () => {
    setVehiculoEditar(null);
    dispararAlerta('info', 'Operación de edición cancelada.');
  };

  // ELIMINAR VEHÍCULO
  const handleEliminar = (placa: string) => {
    const confirmar = window.confirm(`¿Está seguro de eliminar el vehículo con placa ${placa}?`);
    if (confirmar) {
      setVehiculos(prev => prev.filter(v => v.placa !== placa));
      if (vehiculoEditar?.placa === placa) {
        setVehiculoEditar(null);
      }
      dispararAlerta('warning', `🗑️ Vehículo con placa ${placa} eliminado correctamente.`);
    }
  };

  return (
    <div>
      <Navbar />

      {/* BARRA DE PESTAÑAS */}
      <div className="bg-light border-bottom py-2 shadow-sm">
        <div className="container d-flex gap-2">
          <button
            type="button"
            className={`btn btn-sm fw-bold ${tabActiva === 'control' ? 'btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => setTabActiva('control')}
          >
            🅿️ Control de Bahías y Cobro (Operación)
          </button>
          <button
            type="button"
            className={`btn btn-sm fw-bold ${tabActiva === 'vehiculos' ? 'btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => setTabActiva('vehiculos')}
          >
            🚗 Gestión de Vehículos (CRUD)
          </button>
        </div>
      </div>

      <div className="container py-3">
        {/* BANNER DINÁMICO DE ALERTAS */}
        {alerta && (
          <div className={`alert alert-${alerta.tipo} alert-dismissible fade show d-flex align-items-center`} role="alert">
            <div>{alerta.mensaje}</div>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={() => setAlerta(null)}
            ></button>
          </div>
        )}

        {/* CONTENIDO SEGÚN LA PESTAÑA SELECCIONADA */}
        {tabActiva === 'control' ? (
          <ControlParqueadero />
        ) : (
          <div>
            <VehiculoForm
              onGuardar={handleGuardarVehiculo}
              vehiculoEditar={vehiculoEditar}
              onCancelarEdicion={handleCancelarEdicion}
            />
            <VehiculoTable
              vehiculos={vehiculos}
              onEditar={handleEditar}
              onEliminar={handleEliminar}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
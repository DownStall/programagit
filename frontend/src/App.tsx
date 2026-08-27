import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { VehiculoForm } from './components/VehiculoForm';
import { VehiculoTable } from './components/VehiculoTable';
import { Vehiculo } from './types/vehiculo';

/**
 * Componente principal e integrador de estados de ParkControl Frontend.
 */
export function App() {
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>([
    { placa: 'ABC123', marca: 'Toyota', modelo: 'Corolla', color: 'Gris', idCliente: 101, idTipoVehiculo: 1 },
    { placa: 'XYZ789', marca: 'Yamaha', modelo: 'FZ25', color: 'Negro', idCliente: 102, idTipoVehiculo: 2 },
  ]);

  const [vehiculoEditar, setVehiculoEditar] = useState<Vehiculo | null>(null);

  const handleGuardar = (nuevoVehiculo: Vehiculo, esEdicion: boolean) => {
    if (esEdicion) {
      setVehiculos((prev) =>
        prev.map((v) => (v.placa === nuevoVehiculo.placa ? nuevoVehiculo : v))
      );
      setVehiculoEditar(null);
    } else {
      setVehiculos((prev) => [...prev, nuevoVehiculo]);
    }
  };

  const handleEditar = (vehiculo: Vehiculo) => {
    setVehiculoEditar(vehiculo);
  };

  const handleEliminar = (placa: string) => {
    if (confirm(`¿Está seguro de eliminar el vehículo con placa ${placa}?`)) {
      setVehiculos((prev) => prev.filter((v) => v.placa !== placa));
    }
  };

  const handleCancelarEdicion = () => {
    setVehiculoEditar(null);
  };

  return (
    <div className="bg-light min-vh-100">
      <Navbar />
      <div className="container pb-5">
        <VehiculoForm
          onGuardar={handleGuardar}
          vehiculoEditar={vehiculoEditar}
          onCancelarEdicion={handleCancelarEdicion}
        />
        <VehiculoTable
          vehiculos={vehiculos}
          onEditar={handleEditar}
          onEliminar={handleEliminar}
        />
      </div>
    </div>
  );
}

export default App;
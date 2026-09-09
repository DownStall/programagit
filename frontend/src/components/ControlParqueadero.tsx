import React, { useState, useEffect } from 'react';
import { Bahia, FacturaCobro, TurnoCaja } from '../types/parqueadero';

const BAHIAS_BASE: Bahia[] = [
  { id: '1', codigo: 'A-01', tipo: 'Auto', estado: 'OCUPADO', placaActual: 'ABC123', horaIngreso: '14:10' },
  { id: '2', codigo: 'A-02', tipo: 'Auto', estado: 'DISPONIBLE' },
  { id: '3', codigo: 'A-03', tipo: 'Auto', estado: 'DISPONIBLE' },
  { id: '4', codigo: 'A-04', tipo: 'Auto', estado: 'DISPONIBLE' },
  { id: '5', codigo: 'M-01', tipo: 'Moto', estado: 'OCUPADO', placaActual: 'XYZ789', horaIngreso: '14:45' },
  { id: '6', codigo: 'M-02', tipo: 'Moto', estado: 'DISPONIBLE' },
  { id: '7', codigo: 'M-03', tipo: 'Moto', estado: 'DISPONIBLE' },
  { id: '8', codigo: 'M-04', tipo: 'Moto', estado: 'DISPONIBLE' },
];

export const ControlParqueadero: React.FC = () => {
  // 1. ESTADOS PERSISTENTES EN LOCALSTORAGE
  const [bahias, setBahias] = useState<Bahia[]>(() => {
    const data = localStorage.getItem('parkcontrol_bahias');
    return data ? JSON.parse(data) : BAHIAS_BASE;
  });

  const [facturas, setFacturas] = useState<FacturaCobro[]>(() => {
    const data = localStorage.getItem('parkcontrol_facturas');
    return data ? JSON.parse(data) : [];
  });

  const [turno, setTurno] = useState<TurnoCaja>(() => {
    const data = localStorage.getItem('parkcontrol_turno');
    return data ? JSON.parse(data) : { activo: false, operador: '', montoInicial: 0, horaApertura: '' };
  });

  // Guardar automáticamente ante cualquier cambio
  useEffect(() => {
    localStorage.setItem('parkcontrol_bahias', JSON.stringify(bahias));
  }, [bahias]);

  useEffect(() => {
    localStorage.setItem('parkcontrol_facturas', JSON.stringify(facturas));
  }, [facturas]);

  useEffect(() => {
    localStorage.setItem('parkcontrol_turno', JSON.stringify(turno));
  }, [turno]);

  // 2. ESTADOS DE FORMULARIO
  const [placaEntrada, setPlacaEntrada] = useState('');
  const [tipoEntrada, setTipoEntrada] = useState<'Auto' | 'Moto'>('Auto');
  const [bahiaSeleccionada, setBahiaSeleccionada] = useState('');

  // Estados de turno
  const [inputOperador, setInputOperador] = useState('');
  const [inputBase, setInputBase] = useState<number | ''>('');
  const [modalCierre, setModalCierre] = useState(false);
  const [efectivoEntregado, setEfectivoEntregado] = useState<number | ''>('');

  // Modal de liquidación
  const [cobroActual, setCobroActual] = useState<{ bahia: Bahia; minutos: number; total: number } | null>(null);

  // 3. APERTURA DE TURNO
  const handleAbrirTurno = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputOperador.trim() || inputBase === '' || Number(inputBase) < 0) {
      alert('Ingrese el nombre del operador y una base de caja válida.');
      return;
    }

    const ahora = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setTurno({
      activo: true,
      operador: inputOperador.trim(),
      montoInicial: Number(inputBase),
      horaApertura: ahora,
    });
    setFacturas([]); // Reiniciar facturas del nuevo turno
    setInputOperador('');
    setInputBase('');
  };

  // 4. REGISTRO DE ENTRADA VEHICULAR
  const handleEntrada = (e: React.FormEvent) => {
    e.preventDefault();
    if (!turno.activo) {
      alert('⚠️ Debe abrir un turno de caja antes de registrar ingresos.');
      return;
    }

    if (!placaEntrada || !bahiaSeleccionada) {
      alert('Complete la placa y seleccione una bahía libre.');
      return;
    }

    const ahora = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setBahias(prev =>
      prev.map(b =>
        b.codigo === bahiaSeleccionada
          ? { ...b, estado: 'OCUPADO', placaActual: placaEntrada.toUpperCase(), horaIngreso: ahora }
          : b
      )
    );

    alert(`✅ Tiquete generado: Placa ${placaEntrada.toUpperCase()} en celda ${bahiaSeleccionada}`);
    setPlacaEntrada('');
    setBahiaSeleccionada('');
  };

  // 5. LIQUIDAR COBRO
  const iniciarSalida = (bahia: Bahia) => {
    if (!turno.activo) {
      alert('⚠️ El turno de caja no está abierto.');
      return;
    }

    const minutos = Math.floor(Math.random() * 90) + 15; // Simulación de tiempo
    const tarifaMinuto = bahia.tipo === 'Auto' ? 60 : 35;
    const total = minutos * tarifaMinuto;

    setCobroActual({ bahia, minutos, total });
  };

  const procesarCobro = (metodo: 'Efectivo' | 'Nequi' | 'Tarjeta') => {
    if (!cobroActual) return;

    const nuevaFactura: FacturaCobro = {
      id: Date.now(),
      placa: cobroActual.bahia.placaActual || 'N/A',
      tiempoMinutos: cobroActual.minutos,
      total: cobroActual.total,
      metodoPago: metodo,
      fecha: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setFacturas(prev => [nuevaFactura, ...prev]);

    // Liberar la bahía
    setBahias(prev =>
      prev.map(b =>
        b.id === cobroActual.bahia.id
          ? { ...b, estado: 'DISPONIBLE', placaActual: undefined, horaIngreso: undefined }
          : b
      )
    );

    alert(`✅ Cobro de $${cobroActual.total.toLocaleString()} COP procesado con ${metodo}. Bahía ${cobroActual.bahia.codigo} disponible.`);
    setCobroActual(null);
  };

  // 6. CÁLCULOS MATEMÁTICOS DE CAJA
  const totalEfectivo = facturas
    .filter(f => f.metodoPago === 'Efectivo')
    .reduce((acc, f) => acc + f.total, 0);

  const totalDigital = facturas
    .filter(f => f.metodoPago !== 'Efectivo')
    .reduce((acc, f) => acc + f.total, 0);

  const totalVentas = totalEfectivo + totalDigital;
  const efectivoEsperadoEnCaja = turno.montoInicial + totalEfectivo;
  const entregadoNum = efectivoEntregado === '' ? 0 : Number(efectivoEntregado);
  const diferenciaArqueo = entregadoNum - efectivoEsperadoEnCaja;

  // 7. CONFIRMAR CIERRE DE TURNO
  const handleConfirmarCierre = () => {
    if (efectivoEntregado === '') {
      alert('Ingrese la cantidad de dinero físico contado en la caja.');
      return;
    }

    const estadoCuadre =
      diferenciaArqueo === 0
        ? 'CUADRE EXACTO'
        : diferenciaArqueo > 0
        ? `SOBRANTE DE $${diferenciaArqueo.toLocaleString()} COP`
        : `FALTANTE DE $${Math.abs(diferenciaArqueo).toLocaleString()} COP`;

    alert(
      `🏁 TURNO FINALIZADO\n` +
      `Operador: ${turno.operador}\n` +
      `Base Inicial: $${turno.montoInicial.toLocaleString()} COP\n` +
      `Recaudo Efectivo: $${totalEfectivo.toLocaleString()} COP\n` +
      `Recaudo Digital: $${totalDigital.toLocaleString()} COP\n` +
      `Efectivo Esperado: $${efectivoEsperadoEnCaja.toLocaleString()} COP\n` +
      `Efectivo Entregado: $${entregadoNum.toLocaleString()} COP\n` +
      `Resultado: ${estadoCuadre}`
    );

    setTurno({ activo: false, operador: '', montoInicial: 0, horaApertura: '' });
    setFacturas([]);
    setModalCierre(false);
    setEfectivoEntregado('');
  };

  return (
    <div className="container mt-2">
      {/* SECCIÓN A: ESTADO Y CONTROL DE TURNO */}
      <div className="card shadow-sm mb-4 border-primary">
        <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0">💼 Gestión de Turno de Caja</h5>
          <span className={`badge ${turno.activo ? 'bg-success' : 'bg-secondary'}`}>
            {turno.activo ? `Turno Activo: ${turno.operador}` : 'Turno Cerrado'}
          </span>
        </div>
        <div className="card-body">
          {!turno.activo ? (
            <form onSubmit={handleAbrirTurno} className="row g-3 align-items-end">
              <div className="col-md-5">
                <label className="form-label fw-bold">Nombre del Operador / Cajero</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej. Yeison Guerrero"
                  value={inputOperador}
                  onChange={e => setInputOperador(e.target.value)}
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label fw-bold">Base Inicial en Efectivo ($ COP)</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Ej. 50000"
                  min="0"
                  value={inputBase}
                  onChange={e => setInputBase(e.target.value === '' ? '' : Number(e.target.value))}
                  required
                />
              </div>
              <div className="col-md-3">
                <button type="submit" className="btn btn-success w-100 fw-bold">
                  🟢 Abrir Turno de Caja
                </button>
              </div>
            </form>
          ) : (
            <div className="row align-items-center">
              <div className="col-md-3">
                <small className="text-muted d-block">Hora Apertura:</small>
                <strong>{turno.horaApertura}</strong>
              </div>
              <div className="col-md-3">
                <small className="text-muted d-block">Base Inicial:</small>
                <strong className="text-primary">${turno.montoInicial.toLocaleString()} COP</strong>
              </div>
              <div className="col-md-3">
                <small className="text-muted d-block">Efectivo en Caja Esperado:</small>
                <strong className="text-success">${efectivoEsperadoEnCaja.toLocaleString()} COP</strong>
              </div>
              <div className="col-md-3 text-end">
                <button className="btn btn-danger fw-bold w-100" onClick={() => setModalCierre(true)}>
                  🔒 Cerrar y Cuadrar Turno
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SECCIÓN B: MAPA DE BAHÍAS EN TIEMPO REAL */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0">🗺️ Mapa de Bahías en Tiempo Real</h5>
          <div>
            <span className="badge bg-success me-2">Verde: Disponible</span>
            <span className="badge bg-danger">Rojo: Ocupado</span>
          </div>
        </div>
        <div className="card-body">
          <div className="row g-3">
            {bahias.map(b => (
              <div key={b.id} className="col-6 col-md-3">
                <div
                  className={`p-3 text-center rounded border border-2 ${
                    b.estado === 'DISPONIBLE' ? 'bg-success text-white border-success' : 'bg-danger text-white border-danger'
                  }`}
                  style={{ minHeight: '110px' }}
                >
                  <h5 className="fw-bold mb-1">{b.codigo} ({b.tipo})</h5>
                  <p className="small mb-1">{b.estado}</p>
                  {b.estado === 'OCUPADO' ? (
                    <div>
                      <span className="badge bg-light text-dark mb-2">{b.placaActual}</span><br />
                      <button className="btn btn-sm btn-warning fw-bold text-dark" onClick={() => iniciarSalida(b)}>
                        Cobrar Salida
                      </button>
                    </div>
                  ) : (
                    <span className="small text-light">Libre para asignar</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECCIÓN C: ENTRADA Y ARQUEO */}
      <div className="row">
        {/* ENTRADA VEHICULAR */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">📥 Registro de Entrada Vehicular</h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleEntrada}>
                <div className="mb-3">
                  <label className="form-label fw-bold">Placa del Vehículo</label>
                  <input
                    type="text"
                    className="form-control text-uppercase"
                    placeholder="Ej. KHT456"
                    value={placaEntrada}
                    onChange={e => setPlacaEntrada(e.target.value)}
                    required
                  />
                </div>
                <div className="row mb-3">
                  <div className="col">
                    <label className="form-label fw-bold">Tipo</label>
                    <select
                      className="form-select"
                      value={tipoEntrada}
                      onChange={e => setTipoEntrada(e.target.value as 'Auto' | 'Moto')}
                    >
                      <option value="Auto">Automóvil</option>
                      <option value="Moto">Motocicleta</option>
                    </select>
                  </div>
                  <div className="col">
                    <label className="form-label fw-bold">Bahía Libre</label>
                    <select
                      className="form-select"
                      value={bahiaSeleccionada}
                      onChange={e => setBahiaSeleccionada(e.target.value)}
                      required
                    >
                      <option value="">Seleccione...</option>
                      {bahias
                        .filter(b => b.estado === 'DISPONIBLE' && b.tipo === tipoEntrada)
                        .map(b => (
                          <option key={b.id} value={b.codigo}>{b.codigo}</option>
                        ))}
                    </select>
                  </div>
                </div>
                <button type="submit" className="btn btn-success w-100 fw-bold" disabled={!turno.activo}>
                  {turno.activo ? 'Emitir Tiquete e Ingresar' : 'Abra Turno para Ingresar'}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* ARQUEO DE CAJA */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
              <h5 className="mb-0">💵 Arqueo de Caja del Turno</h5>
              <span className="badge bg-light text-dark fw-bold">
                Ventas: ${totalVentas.toLocaleString()} COP
              </span>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive" style={{ maxHeight: '250px' }}>
                <table className="table table-sm table-striped mb-0 text-center">
                  <thead className="table-light">
                    <tr>
                      <th>Hora</th>
                      <th>Placa</th>
                      <th>Estancia</th>
                      <th>Método</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {facturas.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-muted p-4">No hay cobros registrados en este turno.</td>
                      </tr>
                    ) : (
                      facturas.map(f => (
                        <tr key={f.id}>
                          <td>{f.fecha}</td>
                          <td><strong>{f.placa}</strong></td>
                          <td>{f.tiempoMinutos} min</td>
                          <td>
                            <span className={`badge ${f.metodoPago === 'Efectivo' ? 'bg-success' : 'bg-primary'}`}>
                              {f.metodoPago}
                            </span>
                          </td>
                          <td className="text-success fw-bold">${f.total.toLocaleString()}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL: LIQUIDACIÓN Y FACTURACIÓN */}
      {cobroActual && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header bg-warning">
                <h5 className="modal-title fw-bold">Facturar Estancia: {cobroActual.bahia.placaActual}</h5>
                <button type="button" className="btn-close" onClick={() => setCobroActual(null)}></button>
              </div>
              <div className="modal-body text-center">
                <p className="lead mb-1">Bahía: <strong>{cobroActual.bahia.codigo}</strong> ({cobroActual.bahia.tipo})</p>
                <p className="text-muted">Tiempo computado: <strong>{cobroActual.minutos} minutos</strong></p>
                <h2 className="display-6 text-success fw-bold my-3">
                  ${cobroActual.total.toLocaleString()} COP
                </h2>
                <p className="small text-secondary">Seleccione el método de pago recibido:</p>
                <div className="d-flex justify-content-center gap-2">
                  <button className="btn btn-outline-success fw-bold" onClick={() => procesarCobro('Efectivo')}>💵 Efectivo</button>
                  <button className="btn btn-outline-primary fw-bold" onClick={() => procesarCobro('Nequi')}>📱 Nequi</button>
                  <button className="btn btn-outline-dark fw-bold" onClick={() => procesarCobro('Tarjeta')}>💳 Tarjeta</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: CIERRE Y MATEMÁTICA DEL TURNO */}
      {modalCierre && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header bg-danger text-white">
                <h5 className="modal-title fw-bold">Cierre y Balance del Turno</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setModalCierre(false)}></button>
              </div>
              <div className="modal-body">
                <ul className="list-group list-group-flush mb-3">
                  <li className="list-group-item d-flex justify-content-between">
                    <span>Base Inicial de Caja:</span>
                    <strong>${turno.montoInicial.toLocaleString()} COP</strong>
                  </li>
                  <li className="list-group-item d-flex justify-content-between">
                    <span>Recaudo en Efectivo:</span>
                    <strong className="text-success">+ ${totalEfectivo.toLocaleString()} COP</strong>
                  </li>
                  <li className="list-group-item d-flex justify-content-between">
                    <span>Recaudo Digital (Nequi / Tarjeta):</span>
                    <strong>${totalDigital.toLocaleString()} COP</strong>
                  </li>
                  <li className="list-group-item d-flex justify-content-between bg-light fw-bold">
                    <span>Total Efectivo Esperado en Caja:</span>
                    <span className="text-primary">${efectivoEsperadoEnCaja.toLocaleString()} COP</span>
                  </li>
                </ul>

                <div className="mb-3">
                  <label className="form-label fw-bold">Efectivo Físico Contado en Caja ($ COP):</label>
                  <input
                    type="number"
                    className="form-control form-control-lg"
                    placeholder="Monto entregado por el cajero"
                    value={efectivoEntregado}
                    onChange={e => setEfectivoEntregado(e.target.value === '' ? '' : Number(e.target.value))}
                  />
                </div>

                {efectivoEntregado !== '' && (
                  <div
                    className={`alert ${
                      diferenciaArqueo === 0
                        ? 'alert-success'
                        : diferenciaArqueo > 0
                        ? 'alert-info'
                        : 'alert-danger'
                    } text-center fw-bold`}
                  >
                    {diferenciaArqueo === 0 && '✅ Cuadre de caja exacto.'}
                    {diferenciaArqueo > 0 && `🔵 Sobrante en caja: +$${diferenciaArqueo.toLocaleString()} COP.`}
                    {diferenciaArqueo < 0 && `🔴 Faltante en caja: -$${Math.abs(diferenciaArqueo).toLocaleString()} COP.`}
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setModalCierre(false)}>
                  Cancelar
                </button>
                <button type="button" className="btn btn-danger fw-bold" onClick={handleConfirmarCierre}>
                  Confirmar y Finalizar Turno
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
import { useState } from 'react';
import { presupuestos as initialPres, clientes, piezas } from '../data/mockData';

const pillEstado = { Aprobado: 'aprobado', Pendiente: 'pendiente', Rechazado: 'rechazado', Finalizado: 'finalizado' };

export default function Presupuestos() {
  const [tab, setTab] = useState(0);
  const [filtroEstado, setFiltroEstado] = useState('');
  const [busqueda, setBusqueda] = useState('');

  // Form state
  const [form, setForm] = useState({ clienteId: '', piezaId: '', horas: '', costoHora: '', anticipo: '', fechaEntrega: '', materiales: '' });
  const monto = form.horas && form.costoHora ? (parseFloat(form.horas) * parseFloat(form.costoHora)) : 0;

  const getCliente = (id) => clientes.find(c => c.id === id)?.razonSocial ?? '—';
  const getPieza   = (id) => piezas.find(p => p.id === id)?.nombre ?? '—';

  const filtrados = initialPres.filter(p => {
    const coincide = p.numero.toLowerCase().includes(busqueda.toLowerCase()) ||
      getCliente(p.clienteId).toLowerCase().includes(busqueda.toLowerCase());
    const est = filtroEstado ? p.estado === filtroEstado : true;
    return coincide && est;
  });

  return (
    <>
      <div className="tabs">
        {['Lista', 'Nuevo presupuesto'].map((t, i) => (
          <button key={t} className={`tab${tab === i ? ' active' : ''}`} onClick={() => setTab(i)}>{t}</button>
        ))}
      </div>

      {tab === 0 && (
        <>
          <div className="search-bar">
            <input className="search-input" placeholder="Buscar por número, cliente…" value={busqueda} onChange={e => setBusqueda(e.target.value)} />
            <select className="filter-select" value={filtroEstado} onChange={e => setFiltroEstado(e.target.value)}>
              <option value="">Todos los estados</option>
              <option>Pendiente</option>
              <option>Aprobado</option>
              <option>Rechazado</option>
              <option>Finalizado</option>
            </select>
            <button className="btn-accent" onClick={() => setTab(1)}>+ Nuevo presupuesto</button>
          </div>
          <div className="card">
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>#</th><th>Cliente</th><th>Pieza</th><th>Hs. Est.</th>
                    <th>Monto total</th><th>Seña</th><th>Saldo</th>
                    <th>F. entrega</th><th>Estado</th><th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filtrados.map(p => (
                    <tr key={p.id}>
                      <td><strong>{p.numero}</strong></td>
                      <td>{getCliente(p.clienteId)}</td>
                      <td>{getPieza(p.piezaId)}</td>
                      <td>{p.horasEst} hs</td>
                      <td>${p.montoTotal.toLocaleString('es-AR')}</td>
                      <td>{p.anticipo ? `$${p.anticipo.toLocaleString('es-AR')}` : '—'}</td>
                      <td>${p.saldo.toLocaleString('es-AR')}</td>
                      <td>{p.fechaEntrega ?? '—'}</td>
                      <td><span className={`pill pill-${pillEstado[p.estado]}`}>{p.estado}</span></td>
                      <td>
                        <button className="act-btn">Ver</button>
                        <button className="act-btn edit">Editar</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {tab === 1 && (
        <div className="card">
          <div className="card-title">Nuevo presupuesto</div>
          <div className="form-row" style={{ marginBottom: '1rem' }}>
            <div className="form-group">
              <label>Cliente</label>
              <select className="form-control" value={form.clienteId} onChange={e => setForm({ ...form, clienteId: e.target.value })}>
                <option value="">-- Seleccionar cliente --</option>
                {clientes.map(c => <option key={c.id} value={c.id}>{c.razonSocial}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Pieza</label>
              <select className="form-control" value={form.piezaId} onChange={e => setForm({ ...form, piezaId: e.target.value })}>
                <option value="">-- Seleccionar pieza --</option>
                {piezas.map(p => <option key={p.id} value={p.id}>{p.codigo} — {p.nombre}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row-3" style={{ marginBottom: '1rem' }}>
            <div className="form-group">
              <label>Horas estimadas</label>
              <input className="form-control" type="number" placeholder="0" value={form.horas} onChange={e => setForm({ ...form, horas: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Costo x hora ($)</label>
              <input className="form-control" type="number" placeholder="0" value={form.costoHora} onChange={e => setForm({ ...form, costoHora: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Monto total ($)</label>
              <input className="form-control" readOnly value={monto ? `$${monto.toLocaleString('es-AR')}` : ''} style={{ background: '#f8fafc', fontWeight: 700, color: 'var(--primary)' }} />
            </div>
          </div>
          <div className="form-row" style={{ marginBottom: '1rem' }}>
            <div className="form-group">
              <label>Anticipo / Seña ($)</label>
              <input className="form-control" type="number" placeholder="0" value={form.anticipo} onChange={e => setForm({ ...form, anticipo: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Fecha de entrega estimada</label>
              <input className="form-control" type="date" value={form.fechaEntrega} onChange={e => setForm({ ...form, fechaEntrega: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label>Materiales a utilizar</label>
            <textarea className="form-control" rows="2" placeholder="Ej: Acero 1045 — 2kg, Insertos CNMG x4…" value={form.materiales} onChange={e => setForm({ ...form, materiales: e.target.value })} />
          </div>
          <div className="form-actions">
            <button className="btn-save">Guardar presupuesto</button>
            <button className="btn-cancel" onClick={() => setTab(0)}>Cancelar</button>
          </div>
        </div>
      )}
    </>
  );
}

import { useState } from 'react';
import { residuos } from '../data/mockData';

const pillEstado = { Almacenado: 'pendiente', Vendido: 'aprobado', Reciclado: 'finalizado' };

export default function Residuos() {
  const [form, setForm] = useState({ tipo: 'Viruta', clasificacion: 'Reciclable', material: 'Acero', pesoKg: '', fecha: '', ordenId: '' });

  const totalAlmacenado = residuos.filter(r => r.estado === 'Almacenado').reduce((acc, r) => acc + r.pesoKg, 0);
  const maxCap = 500;
  const pct = Math.round((totalAlmacenado / maxCap) * 100);

  return (
    <>
      <div className="stats-grid stats-grid-3" style={{ marginBottom: '1.2rem' }}>
        <div className="stat-card">
          <div className="stat-label">Viruta almacenada</div>
          <div className="stat-value">{totalAlmacenado} kg</div>
          <div style={{ marginTop: 8 }}>
            <div className="progress">
              <div className="progress-bar warning" style={{ width: `${pct}%` }} />
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>{pct}% de capacidad ({maxCap} kg máx.)</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Material reciclado (mes)</div>
          <div className="stat-value">180 kg</div>
          <span className="badge badge-success">56% reciclado</span>
        </div>
        <div className="stat-card">
          <div className="stat-label">Ingreso estimado</div>
          <div className="stat-value">$48.000</div>
          <div className="stat-sub">Listo para retiro — AIMAR Metales</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title">Registrar residuos</div>
          <div className="form-row">
            <div className="form-group">
              <label>Tipo de residuo</label>
              <select className="form-control" value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })}>
                <option>Viruta</option>
                <option>Pieza descartada</option>
                <option>Retazo</option>
              </select>
            </div>
            <div className="form-group">
              <label>Clasificación</label>
              <select className="form-control" value={form.clasificacion} onChange={e => setForm({ ...form, clasificacion: e.target.value })}>
                <option>Reciclable</option>
                <option>Reutilizable</option>
                <option>No reciclable</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Material</label>
              <select className="form-control" value={form.material} onChange={e => setForm({ ...form, material: e.target.value })}>
                <option>Acero</option>
                <option>Aluminio</option>
                <option>Bronce</option>
                <option>Fundición</option>
              </select>
            </div>
            <div className="form-group">
              <label>Peso (kg)</label>
              <input className="form-control" type="number" placeholder="0.0" value={form.pesoKg} onChange={e => setForm({ ...form, pesoKg: e.target.value })} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>OT asociada</label>
              <select className="form-control" value={form.ordenId} onChange={e => setForm({ ...form, ordenId: e.target.value })}>
                <option value="">-- Seleccionar --</option>
                <option value="1">OT-041 — Buje Eje</option>
                <option value="2">OT-040 — Piñón CNC</option>
              </select>
            </div>
            <div className="form-group">
              <label>Fecha</label>
              <input className="form-control" type="date" value={form.fecha} onChange={e => setForm({ ...form, fecha: e.target.value })} />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn-save">Registrar residuo</button>
          </div>
        </div>

        <div className="card">
          <div className="card-title">Historial de residuos</div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Fecha</th><th>Tipo</th><th>Material</th><th>Peso</th><th>Estado</th></tr>
              </thead>
              <tbody>
                {residuos.map(r => (
                  <tr key={r.id}>
                    <td>{r.fecha}</td>
                    <td>{r.tipo}</td>
                    <td>{r.material}</td>
                    <td>{r.pesoKg} kg</td>
                    <td><span className={`pill pill-${pillEstado[r.estado]}`}>{r.estado}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

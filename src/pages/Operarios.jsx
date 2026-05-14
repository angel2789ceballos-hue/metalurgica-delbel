import { useState } from 'react';
import { ordenes, maquinas } from '../data/mockData';

export default function Operarios() {
  const [form, setForm] = useState({ ordenId: '', maquinaId: '', horaInicio: '08:00', horaFin: '', estado: 'En proceso', materiales: '', obs: '' });

  return (
    <div className="grid-2">
      <div className="card">
        <div className="card-title">Mi turno actual — Operario 1</div>
        <div className="alert alert-info">
          Orden de trabajo asignada: <strong>#OT-041</strong> — Buje Eje Delantero (MATRIMET SRL)
        </div>

        <div className="form-group">
          <label>Máquina utilizada</label>
          <select className="form-control" value={form.maquinaId} onChange={e => setForm({ ...form, maquinaId: e.target.value })}>
            <option value="">-- Seleccionar máquina --</option>
            {maquinas.filter(m => m.estado === 'Operativo').map(m => (
              <option key={m.id} value={m.id}>{m.nombre}</option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Hora inicio</label>
            <input className="form-control" type="time" value={form.horaInicio} onChange={e => setForm({ ...form, horaInicio: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Hora fin</label>
            <input className="form-control" type="time" value={form.horaFin} onChange={e => setForm({ ...form, horaFin: e.target.value })} />
          </div>
        </div>

        <div className="form-group">
          <label>Estado</label>
          <select className="form-control" value={form.estado} onChange={e => setForm({ ...form, estado: e.target.value })}>
            <option>Iniciado</option>
            <option>En proceso</option>
            <option>Finalizado</option>
          </select>
        </div>

        <div className="form-group">
          <label>Materiales utilizados</label>
          <textarea className="form-control" rows="2" placeholder="Ej: Insertos CNMG x2, refrigerante…" value={form.materiales} onChange={e => setForm({ ...form, materiales: e.target.value })} />
        </div>

        <div className="form-group">
          <label>Observaciones</label>
          <textarea className="form-control" rows="2" placeholder="Observaciones opcionales…" value={form.obs} onChange={e => setForm({ ...form, obs: e.target.value })} />
        </div>

        <div className="form-actions">
          <button className="btn-save">Guardar registro</button>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Historial del día</div>
        <table>
          <thead>
            <tr><th>OT</th><th>Inicio</th><th>Fin</th><th>Máquina</th><th>Estado</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>#OT-041</td><td>08:00</td><td>—</td>
              <td style={{ fontSize: 12 }}>Torno CNC</td>
              <td><span className="pill pill-proceso">En proceso</span></td>
            </tr>
            <tr>
              <td>#OT-040</td><td>07:00</td><td>07:55</td>
              <td style={{ fontSize: 12 }}>ANAYAK</td>
              <td><span className="pill pill-finalizado">Finalizado</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

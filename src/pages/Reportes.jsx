import { useState } from 'react';

export default function Reportes() {
  const [tipo, setTipo] = useState('Producción');
  const [desde, setDesde] = useState('2026-03-01');
  const [hasta, setHasta] = useState('2026-04-14');

  return (
    <>
      <div className="alert alert-info">
        Seleccioná el tipo de reporte, aplicá los filtros y generá el informe en PDF o Excel.
      </div>

      <div className="card" style={{ marginBottom: '1.2rem' }}>
        <div className="card-title">Configurar reporte</div>
        <div className="form-row-3" style={{ marginBottom: '1rem' }}>
          <div className="form-group">
            <label>Tipo de reporte</label>
            <select className="form-control" value={tipo} onChange={e => setTipo(e.target.value)}>
              <option>Producción</option>
              <option>Presupuestos</option>
              <option>Órdenes de trabajo</option>
              <option>Maquinaria</option>
              <option>Residuos / Viruta</option>
              <option>Operarios</option>
            </select>
          </div>
          <div className="form-group">
            <label>Desde</label>
            <input className="form-control" type="date" value={desde} onChange={e => setDesde(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Hasta</label>
            <input className="form-control" type="date" value={hasta} onChange={e => setHasta(e.target.value)} />
          </div>
        </div>
        <div className="form-row" style={{ marginBottom: '1rem' }}>
          <div className="form-group">
            <label>Filtrar por cliente (opcional)</label>
            <select className="form-control">
              <option>Todos los clientes</option>
              <option>MATRIMET SRL</option>
              <option>GESTAMP ARG.</option>
            </select>
          </div>
          <div className="form-group">
            <label>Filtrar por operario (opcional)</label>
            <select className="form-control">
              <option>Todos los operarios</option>
              <option>Carlos Pereyra</option>
              <option>Luis Cepeda</option>
            </select>
          </div>
        </div>
        <div className="form-actions">
          <button className="btn-save">Generar reporte</button>
          <button className="btn-cancel">Exportar PDF</button>
          <button className="btn-cancel">Exportar Excel</button>
        </div>
      </div>

      <div className="grid-3">
        <div className="card">
          <div className="card-title">Piezas fabricadas — Abril 2026</div>
          <div className="stat-value" style={{ fontSize: 32, margin: '8px 0' }}>48</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>+12% vs. marzo</div>
        </div>
        <div className="card">
          <div className="card-title">Horas trabajadas — Abril 2026</div>
          <div className="stat-value" style={{ fontSize: 32, margin: '8px 0' }}>312 hs</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Operario 1: 168 hs / Op. 2: 144 hs</div>
        </div>
        <div className="card">
          <div className="card-title">Ingresos por presupuestos</div>
          <div className="stat-value" style={{ fontSize: 32, margin: '8px 0' }}>$587.500</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>3 aprobados · 1 pendiente · 1 rechazado</div>
        </div>
      </div>
    </>
  );
}

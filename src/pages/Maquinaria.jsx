import { maquinas } from '../data/mockData';

const estadoClass = { Operativo: 'operativo', Mantenimiento: 'mantenimiento', 'Fuera de servicio': 'fuera' };
const pillMap     = { Operativo: 'finalizado', Mantenimiento: 'pendiente', 'Fuera de servicio': 'rechazado' };
const alertMap    = { Mantenimiento: 'alert-warning', 'Fuera de servicio': 'alert-danger' };

export default function Maquinaria() {
  return (
    <>
      <div className="search-bar">
        <input className="search-input" placeholder="Buscar máquina…" />
        <select className="filter-select">
          <option>Todos los estados</option>
          <option>Operativo</option>
          <option>Mantenimiento</option>
          <option>Fuera de servicio</option>
        </select>
        <button className="btn-accent">+ Registrar máquina</button>
      </div>

      <div className="module-grid">
        {maquinas.map(m => (
          <div key={m.id} className={`maq-card ${estadoClass[m.estado]}`}>
            <div className="maq-card-header">
              <div>
                <h3>{m.nombre}</h3>
                <div className="maq-card-sub">ID: MAQ-00{m.id} · Tipo: {m.tipo}</div>
              </div>
              <span className={`pill pill-${pillMap[m.estado]}`}>{m.estado}</span>
            </div>
            <hr />
            {m.obs
              ? <div className={`alert ${alertMap[m.estado]}`} style={{ marginBottom: 8, fontSize: 12, padding: '6px 10px' }}>{m.obs}</div>
              : <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>Últ. mantenimiento: {m.ultimoMant}</div>
            }
            <div className="maq-card-actions">
              <button className="act-btn">Historial</button>
              {m.estado !== 'Fuera de servicio' && <button className="act-btn edit">Control diario</button>}
              <button className="act-btn">Reporte</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

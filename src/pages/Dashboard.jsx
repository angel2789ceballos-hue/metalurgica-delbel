import { ordenes, presupuestos, maquinas, clientes, piezas } from '../data/mockData';

const estadoMaq = { 'Operativo': 100, 'Mantenimiento': 60, 'Fuera de servicio': 20 };
const barClass  = { 'Operativo': 'success', 'Mantenimiento': 'warning', 'Fuera de servicio': 'danger' };
const pillEstado = { 'En proceso': 'proceso', 'Finalizado': 'finalizado', 'Pendiente': 'pendiente', 'Aprobado': 'aprobado', 'Rechazado': 'rechazado' };

function getClienteNombre(id) { return clientes.find(c => c.id === id)?.razonSocial ?? '—'; }
function getPiezaNombre(id)   { return piezas.find(p => p.id === id)?.nombre ?? '—'; }

export default function Dashboard() {
  const activas   = ordenes.filter(o => o.estado === 'En proceso').length;
  const pendPres  = presupuestos.filter(p => p.estado === 'Pendiente').length;
  const totalPiezas = 48;
  const virutaKg  = 320;

  return (
    <>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Órdenes activas</div>
          <div className="stat-value">{activas}</div>
          <div className="stat-sub">3 finalizan esta semana</div>
          <span className="badge badge-info">En proceso</span>
        </div>
        <div className="stat-card">
          <div className="stat-label">Presupuestos pendientes</div>
          <div className="stat-value">{pendPres}</div>
          <div className="stat-sub">Esperando aprobación</div>
          <span className="badge badge-warning">Pendiente</span>
        </div>
        <div className="stat-card">
          <div className="stat-label">Piezas registradas</div>
          <div className="stat-value">{totalPiezas}</div>
          <div className="stat-sub">+3 este mes</div>
          <span className="badge badge-success">Actualizado</span>
        </div>
        <div className="stat-card">
          <div className="stat-label">Viruta recolectada</div>
          <div className="stat-value">{virutaKg} kg</div>
          <div className="stat-sub">Est. $48.000 a vender</div>
          <span className="badge badge-gray">Almacenado</span>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: '1.2rem' }}>
        <div className="card">
          <div className="section-header">
            <div className="card-title">Órdenes de trabajo recientes</div>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>OT</th><th>Cliente</th><th>Pieza</th><th>Estado</th></tr></thead>
              <tbody>
                {ordenes.slice(0, 4).map(o => (
                  <tr key={o.id}>
                    <td><strong>#{o.numero}</strong></td>
                    <td>{getClienteNombre(o.clienteId)}</td>
                    <td>{getPiezaNombre(o.piezaId)}</td>
                    <td><span className={`pill pill-${pillEstado[o.estado]}`}>{o.estado}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-title">Estado de maquinaria</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {maquinas.map(m => (
              <div key={m.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                  <span>{m.nombre}</span>
                  <span className={`badge badge-${m.estado === 'Operativo' ? 'success' : m.estado === 'Mantenimiento' ? 'warning' : 'danger'}`} style={{ fontSize: '10px' }}>{m.estado}</span>
                </div>
                <div className="progress">
                  <div className={`progress-bar ${barClass[m.estado]}`} style={{ width: `${estadoMaq[m.estado]}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title">Últimos presupuestos</div>
          <table>
            <thead><tr><th>#</th><th>Cliente</th><th>Monto</th><th>Estado</th></tr></thead>
            <tbody>
              {presupuestos.map(p => (
                <tr key={p.id}>
                  <td>{p.numero}</td>
                  <td>{getClienteNombre(p.clienteId)}</td>
                  <td>${p.montoTotal.toLocaleString('es-AR')}</td>
                  <td><span className={`pill pill-${pillEstado[p.estado]}`}>{p.estado}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="card-title">Actividad reciente</div>
          <ul className="timeline">
            {[
              { dot: 'success', text: 'OT-039 finalizada — GESTAMP ARG.', time: 'Hoy, 10:32' },
              { dot: '',        text: 'Nuevo presupuesto P-024 creado',    time: 'Ayer, 16:15' },
              { dot: 'warning', text: 'Alerta: BOLLATI RUH 1000 en mantenimiento', time: 'Ayer, 09:00' },
              { dot: 'success', text: '320 kg de viruta registrada — lista para retiro', time: '20/04/2026' },
            ].map((item, i) => (
              <li className="timeline-item" key={i}>
                <div className={`timeline-dot ${item.dot}`} />
                <div className="timeline-content">
                  <p>{item.text}</p>
                  <small>{item.time}</small>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

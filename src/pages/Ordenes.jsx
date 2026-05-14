import { useState } from 'react';
import { ordenes, clientes, piezas, usuarios, maquinas } from '../data/mockData';

const pillEstado = { 'En proceso': 'proceso', Finalizado: 'finalizado', Pendiente: 'pendiente' };

export default function Ordenes() {
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('');

  const getCliente  = (id) => clientes.find(c => c.id === id)?.razonSocial ?? '—';
  const getPieza    = (id) => piezas.find(p => p.id === id)?.nombre ?? '—';
  const getOperario = (id) => id ? usuarios.find(u => u.id === id)?.nombre ?? '—' : '—';
  const getMaquina  = (id) => id ? maquinas.find(m => m.id === id)?.nombre ?? '—' : '—';

  const filtrados = ordenes.filter(o => {
    const coincide = o.numero.toLowerCase().includes(busqueda.toLowerCase()) ||
      getCliente(o.clienteId).toLowerCase().includes(busqueda.toLowerCase());
    const est = filtroEstado ? o.estado === filtroEstado : true;
    return coincide && est;
  });

  return (
    <>
      <div className="search-bar">
        <input className="search-input" placeholder="Buscar por número de orden, cliente…" value={busqueda} onChange={e => setBusqueda(e.target.value)} />
        <select className="filter-select" value={filtroEstado} onChange={e => setFiltroEstado(e.target.value)}>
          <option value="">Todos los estados</option>
          <option>Pendiente</option>
          <option>En proceso</option>
          <option>Finalizado</option>
        </select>
        <button className="btn-accent">+ Nueva orden</button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>N° Orden</th>
                <th>Cliente</th>
                <th>Pieza</th>
                <th>Operario</th>
                <th>Máquina</th>
                <th>Hs. trabajadas</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map(o => (
                <tr key={o.id}>
                  <td><strong>#{o.numero}</strong></td>
                  <td>{getCliente(o.clienteId)}</td>
                  <td>{getPieza(o.piezaId)}</td>
                  <td>{getOperario(o.operarioId)}</td>
                  <td style={{ fontSize: 12 }}>{getMaquina(o.maquinaId)}</td>
                  <td>{o.horasTrab} / {o.horasEst} hs</td>
                  <td><span className={`pill pill-${pillEstado[o.estado]}`}>{o.estado}</span></td>
                  <td>
                    <button className="act-btn">Ver</button>
                    {o.estado !== 'Finalizado' && <button className="act-btn edit">{o.operarioId ? 'Actualizar' : 'Asignar'}</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

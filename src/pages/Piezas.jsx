import { useState } from 'react';
import { piezas as initialPiezas, clientes } from '../data/mockData';

export default function Piezas() {
  const [busqueda, setBusqueda] = useState('');
  const [filtroMat, setFiltroMat] = useState('');

  const getCliente = (id) => clientes.find(c => c.id === id)?.razonSocial ?? '—';

  const filtradas = initialPiezas.filter(p => {
    const coincide = p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.codigo.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.material.toLowerCase().includes(busqueda.toLowerCase());
    const mat = filtroMat ? p.material.toLowerCase().includes(filtroMat.toLowerCase()) : true;
    return coincide && mat;
  });

  return (
    <>
      <div className="search-bar">
        <input className="search-input" placeholder="Buscar por ID, nombre o material…" value={busqueda} onChange={e => setBusqueda(e.target.value)} />
        <select className="filter-select" value={filtroMat} onChange={e => setFiltroMat(e.target.value)}>
          <option value="">Material</option>
          <option>Acero</option>
          <option>Aluminio</option>
          <option>Bronce</option>
          <option>Fundición</option>
        </select>
        <button className="btn-accent">+ Registrar pieza</button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Material</th>
                <th>Medidas</th>
                <th>Cantidad</th>
                <th>Cliente</th>
                <th>Plano</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtradas.map(p => (
                <tr key={p.id}>
                  <td><strong>{p.codigo}</strong></td>
                  <td>{p.nombre}</td>
                  <td>{p.material}</td>
                  <td>{p.medidas}</td>
                  <td>{p.cantidad} u.</td>
                  <td>{getCliente(p.clienteId)}</td>
                  <td>
                    {p.plano
                      ? <button className="act-btn">{p.plano}</button>
                      : <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>Sin plano</span>
                    }
                  </td>
                  <td>
                    <button className="act-btn">Ver</button>
                    <button className="act-btn edit">Editar</button>
                    <button className="act-btn del">Eliminar</button>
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

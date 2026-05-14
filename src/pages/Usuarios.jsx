import { useState } from 'react';
import { usuarios as initialUsuarios } from '../data/mockData';

const roleColors = { Administrador: 'aprobado', Programador: 'proceso', Operario: 'pendiente' };

export default function Usuarios() {
  const [lista, setLista] = useState(initialUsuarios);
  const [busqueda, setBusqueda] = useState('');
  const [filtroRol, setFiltroRol] = useState('');

  const filtrados = lista.filter(u => {
    const coincide = u.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      u.usuario.toLowerCase().includes(busqueda.toLowerCase()) ||
      u.email.toLowerCase().includes(busqueda.toLowerCase());
    const rol = filtroRol ? u.rol === filtroRol : true;
    return coincide && rol;
  });

  return (
    <>
      <div className="search-bar">
        <input className="search-input" placeholder="Buscar por nombre, usuario o email…" value={busqueda} onChange={e => setBusqueda(e.target.value)} />
        <select className="filter-select" value={filtroRol} onChange={e => setFiltroRol(e.target.value)}>
          <option value="">Todos los roles</option>
          <option>Administrador</option>
          <option>Programador</option>
          <option>Operario</option>
        </select>
        <button className="btn-accent">+ Nuevo usuario</button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nombre y apellido</th>
                <th>Usuario</th>
                <th>Email</th>
                <th>DNI</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map(u => (
                <tr key={u.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#e8f0fb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: 'var(--primary)' }}>
                        {u.iniciales}
                      </div>
                      {u.nombre}
                    </div>
                  </td>
                  <td>{u.usuario}</td>
                  <td>{u.email}</td>
                  <td>{u.dni}</td>
                  <td><span className={`pill pill-${roleColors[u.rol] ?? 'gray'}`}>{u.rol}</span></td>
                  <td><span className="pill pill-finalizado">Activo</span></td>
                  <td>
                    <button className="act-btn">Ver</button>
                    <button className="act-btn edit">Editar</button>
                    {u.rol !== 'Administrador' && <button className="act-btn del">Eliminar</button>}
                  </td>
                </tr>
              ))}
              {filtrados.length === 0 && (
                <tr><td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1.5rem' }}>Sin resultados</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

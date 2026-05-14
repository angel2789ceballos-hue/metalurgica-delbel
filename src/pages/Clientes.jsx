import { useState } from 'react';
import { clientes as initialClientes } from '../data/mockData';

export default function Clientes() {
  const [busqueda, setBusqueda] = useState('');
  const [filtroIva, setFiltroIva] = useState('');

  const filtrados = initialClientes.filter(c => {
    const coincide = c.razonSocial.toLowerCase().includes(busqueda.toLowerCase()) ||
      c.cuit.includes(busqueda);
    const iva = filtroIva ? c.condicionIva === filtroIva : true;
    return coincide && iva;
  });

  return (
    <>
      <div className="search-bar">
        <input className="search-input" placeholder="Buscar por razón social, CUIT…" value={busqueda} onChange={e => setBusqueda(e.target.value)} />
        <select className="filter-select" value={filtroIva} onChange={e => setFiltroIva(e.target.value)}>
          <option value="">Condición IVA</option>
          <option>Resp. Inscripto</option>
          <option>Monotributista</option>
        </select>
        <button className="btn-accent">+ Nuevo cliente</button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Razón social</th>
                <th>CUIT</th>
                <th>Condición IVA</th>
                <th>Teléfono</th>
                <th>Email</th>
                <th>Pedidos</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map(c => (
                <tr key={c.id}>
                  <td><strong>{c.razonSocial}</strong></td>
                  <td>{c.cuit}</td>
                  <td>{c.condicionIva}</td>
                  <td>{c.telefono}</td>
                  <td>{c.email}</td>
                  <td><span className="pill pill-proceso">{c.pedidos} pedidos</span></td>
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

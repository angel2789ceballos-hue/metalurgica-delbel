import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';

const pageTitles = {
  '/dashboard':    'Dashboard',
  '/usuarios':     'Gestión de usuarios',
  '/clientes':     'Gestión de clientes',
  '/piezas':       'Gestión de piezas',
  '/presupuestos': 'Presupuestos',
  '/ordenes':      'Órdenes de trabajo',
  '/maquinaria':   'Maquinaria',
  '/operarios':    'Producción — Operarios',
  '/residuos':     'Residuos y viruta',
  '/reportes':     'Reportes',
};

export default function Layout() {
  const { pathname } = useLocation();
  const title = pageTitles[pathname] ?? 'Sistema Integral';

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="content-area">
        <div className="topbar">
          <h1>{title}</h1>
        </div>
        <div className="page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const navItems = [
  {
    section: 'General',
    links: [
      { to: '/dashboard', label: 'Dashboard', icon: <IconGrid /> },
    ],
  },
  {
    section: 'Gestión',
    links: [
      { to: '/usuarios',     label: 'Usuarios',           icon: <IconUser /> },
      { to: '/clientes',     label: 'Clientes',           icon: <IconClients /> },
      { to: '/piezas',       label: 'Piezas',             icon: <IconPieza /> },
      { to: '/presupuestos', label: 'Presupuestos',       icon: <IconDoc /> },
      { to: '/ordenes',      label: 'Órdenes de trabajo', icon: <IconCheck /> },
    ],
  },
  {
    section: 'Producción',
    links: [
      { to: '/maquinaria', label: 'Maquinaria', icon: <IconGear /> },
      { to: '/operarios',  label: 'Operarios',  icon: <IconOp /> },
    ],
  },
  {
    section: 'Ambiental',
    links: [
      { to: '/residuos', label: 'Residuos / Viruta', icon: <IconTrash /> },
      { to: '/reportes', label: 'Reportes',          icon: <IconReport /> },
    ],
  },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <h2>Metalúrgica<br />Del Bel</h2>
        <p>Sistema Integral v1.0</p>
      </div>

      {navItems.map((section) => (
        <div className="sidebar-section" key={section.section}>
          <div className="sidebar-section-label">{section.section}</div>
          {section.links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
            >
              {link.icon}
              {link.label}
            </NavLink>
          ))}
        </div>
      ))}

      <div className="sidebar-bottom">
        <div className="sidebar-user">
          <div className="avatar-sm">{user?.iniciales}</div>
          <div>
            <div className="sidebar-user-name">{user?.nombre}</div>
            <div className="sidebar-user-role">{user?.rol}</div>
          </div>
        </div>
        <button className="btn-logout" onClick={handleLogout}>Cerrar sesión</button>
      </div>
    </div>
  );
}

function IconGrid() { return <svg fill="none" viewBox="0 0 16 16"><rect x="1" y="1" width="6" height="6" rx="1" fill="currentColor"/><rect x="9" y="1" width="6" height="6" rx="1" fill="currentColor"/><rect x="1" y="9" width="6" height="6" rx="1" fill="currentColor"/><rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor"/></svg>; }
function IconUser() { return <svg fill="none" viewBox="0 0 16 16"><circle cx="8" cy="5" r="3" stroke="currentColor" strokeWidth="1.5"/><path d="M2 14c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>; }
function IconClients() { return <svg fill="none" viewBox="0 0 16 16"><path d="M2 12c0-2.21 2.686-4 6-4s6 1.79 6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="8" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.5"/></svg>; }
function IconPieza() { return <svg fill="none" viewBox="0 0 16 16"><path d="M8 1l2.5 4h-5L8 1zM3.5 10A2.5 2.5 0 106 12.5 2.5 2.5 0 003.5 10zM10 8h4v6h-4V8z" stroke="currentColor" strokeWidth="1.2" fill="none"/></svg>; }
function IconDoc() { return <svg fill="none" viewBox="0 0 16 16"><rect x="2" y="1" width="12" height="14" rx="1" stroke="currentColor" strokeWidth="1.3"/><path d="M5 5h6M5 8h6M5 11h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>; }
function IconCheck() { return <svg fill="none" viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.3"/><path d="M5 8.5l2 2 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>; }
function IconGear() { return <svg fill="none" viewBox="0 0 16 16"><circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.3"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>; }
function IconOp() { return <svg fill="none" viewBox="0 0 16 16"><path d="M9 7a3 3 0 10-6 0M6 10v5M6 10H3M6 10h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/><circle cx="12" cy="5" r="2" stroke="currentColor" strokeWidth="1.3"/></svg>; }
function IconTrash() { return <svg fill="none" viewBox="0 0 16 16"><path d="M3 6h10l-1 8H4L3 6zM1 6h14M6 2h4v4H6V2z" stroke="currentColor" strokeWidth="1.2" fill="none"/></svg>; }
function IconReport() { return <svg fill="none" viewBox="0 0 16 16"><path d="M2 14V6l4-4h8v12H2z" stroke="currentColor" strokeWidth="1.2"/><path d="M6 2v4H2M5 10h6M5 7h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>; }

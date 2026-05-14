import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Login() {
  const [role, setRole] = useState('Administrador');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    login(role);
    navigate('/dashboard');
  };

  return (
    <div className="login-screen">
      <div className="login-box">
        <div className="login-logo">
          <div className="gear-icon">
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
              <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" fill="white"/>
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" stroke="white" strokeWidth="1.5" fill="none"/>
            </svg>
          </div>
          <h1>Sistema Integral</h1>
          <p>Metalúrgica Del Bel</p>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '6px', textAlign: 'center' }}>Ingresar como:</p>
          <div className="roles">
            {['Administrador', 'Operario'].map((r) => (
              <button
                key={r}
                className={`role-btn${role === r ? ' active' : ''}`}
                onClick={() => setRole(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Usuario</label>
          <input className="form-control" type="text" defaultValue="admin" placeholder="usuario o email" />
        </div>
        <div className="form-group">
          <label>Contraseña</label>
          <input className="form-control" type="password" defaultValue="12345678" placeholder="••••••••" />
        </div>

        <button className="btn-primary" style={{ width: '100%', padding: '11px' }} onClick={handleLogin}>
          Ingresar al sistema
        </button>
        <p className="login-forgot">¿Olvidaste tu contraseña?</p>
      </div>
    </div>
  );
}

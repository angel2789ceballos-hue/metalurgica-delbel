import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Usuarios from './pages/Usuarios';
import Clientes from './pages/Clientes';
import Piezas from './pages/Piezas';
import Presupuestos from './pages/Presupuestos';
import Ordenes from './pages/Ordenes';
import Maquinaria from './pages/Maquinaria';
import Operarios from './pages/Operarios';
import Residuos from './pages/Residuos';
import Reportes from './pages/Reportes';

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard"    element={<Dashboard />} />
            <Route path="usuarios"     element={<Usuarios />} />
            <Route path="clientes"     element={<Clientes />} />
            <Route path="piezas"       element={<Piezas />} />
            <Route path="presupuestos" element={<Presupuestos />} />
            <Route path="ordenes"      element={<Ordenes />} />
            <Route path="maquinaria"   element={<Maquinaria />} />
            <Route path="operarios"    element={<Operarios />} />
            <Route path="residuos"     element={<Residuos />} />
            <Route path="reportes"     element={<Reportes />} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

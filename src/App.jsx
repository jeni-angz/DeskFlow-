import { Routes, Route, Navigate } from 'react-router-dom';
import useStore from './store/useStore';
import AppShell from './components/layout/AppShell';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Tickets from './pages/Tickets';
import TicketDetail from './components/tickets/TicketDetail';
import Portal from './pages/Portal';

function ProtectedRoute({ children, allowedRoles }) {
  const auth = useStore((state) => state.auth);

  if (!auth.role) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(auth.role)) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={['admin', 'agent']}>
            <AppShell>
              <Dashboard />
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/tickets"
        element={
          <ProtectedRoute allowedRoles={['admin', 'agent']}>
            <AppShell>
              <Tickets />
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/tickets/:id"
        element={
          <ProtectedRoute allowedRoles={['admin', 'agent']}>
            <AppShell>
              <TicketDetail />
            </AppShell>
          </ProtectedRoute>
        }
      />
      <Route
        path="/portal"
        element={
          <ProtectedRoute allowedRoles={['customer']}>
            <AppShell>
              <Portal />
            </AppShell>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

import { createBrowserRouter, Navigate } from 'react-router';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { AddConsumer } from './pages/AddConsumer';
import { MeterReading } from './pages/MeterReading';
import { BillDetails } from './pages/BillDetails';
import { ConsumerList } from './pages/ConsumerList';
import { NotFound } from './pages/NotFound';
import { useData } from './context/DataContext';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useData();
  
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Login />,
  },
  {
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: '/dashboard',
        element: <Dashboard />,
      },
      {
        path: '/consumers',
        element: <ConsumerList />,
      },
      {
        path: '/add-consumer',
        element: <AddConsumer />,
      },
      {
        path: '/meter-reading',
        element: <MeterReading />,
      },
      {
        path: '/bills',
        element: <BillDetails />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);
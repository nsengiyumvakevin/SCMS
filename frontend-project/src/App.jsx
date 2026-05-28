import { Route, Routes, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SupplierList from './pages/suppliers/SupplierList';
import SupplierForm from './pages/suppliers/SupplierForm';
import ShipmentList from './pages/shipments/ShipmentList';
import ShipmentForm from './pages/shipments/ShipmentForm';
import DeliveryList from './pages/deliveries/DeliveryList';
import DeliveryForm from './pages/deliveries/DeliveryForm';
import DashoardLayout from './layouts/DashoardLayout';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        element={
          <DashoardLayout>
            <ProtectedRoute>
              <Routes>
                <Route index element={<Home />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="suppliers" element={<SupplierList />} />
                <Route path="suppliers/new" element={<SupplierForm />} />
                <Route path="suppliers/:id/edit" element={<SupplierForm />} />
                <Route path="shipments" element={<ShipmentList />} />
                <Route path="shipments/new" element={<ShipmentForm />} />
                <Route path="shipments/:id/edit" element={<ShipmentForm />} />
                <Route path="deliveries" element={<DeliveryList />} />
                <Route path="deliveries/new" element={<DeliveryForm />} />
                <Route path="deliveries/:id/edit" element={<DeliveryForm />} />
              </Routes>
            </ProtectedRoute>
          </DashoardLayout>
        }
      >
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import SupplierList from './pages/suppliers/SupplierList';
import SupplierForm from './pages/suppliers/SupplierForm';
import ShipmentList from './pages/shipments/ShipmentList';
import ShipmentForm from './pages/shipments/ShipmentForm';
import DeliveryList from './pages/deliveries/DeliveryList';
import DeliveryForm from './pages/deliveries/DeliveryForm';
import "./index.css"
import { useAuth } from './context/AuthContext.jsx'

function App() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
  
      <div className="app">
        <nav className="bg-slate-950 text-white shadow-sm">
          <div className="container flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold">Supply Chain Management</h1>
              <p className="text-sm text-slate-300">Manage suppliers, shipments, and deliveries from one dashboard.</p>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-3">
              <Link to="/" className="rounded-2xl border border-white/15 px-4 py-2 transition hover:bg-white/10">Home</Link>
              <Link to="/suppliers" className="rounded-2xl border border-white/15 px-4 py-2 transition hover:bg-white/10">Suppliers</Link>
              <Link to="/shipments" className="rounded-2xl border border-white/15 px-4 py-2 transition hover:bg-white/10">Shipments</Link>
              <Link to="/deliveries" className="rounded-2xl border border-white/15 px-4 py-2 transition hover:bg-white/10">Deliveries</Link>
              {user ? (
                <div className="inline-flex flex-wrap items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-2">
                  <span className="text-sm text-slate-100">Hi, {user.username || user.email}</span>
                  <button onClick={handleLogout} className="rounded-2xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600">Logout</button>
                </div>
              ) : (
                <Link to="/login" className="rounded-2xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-600">Login</Link>
              )}
            </div>
          </div>
        </nav>
        
        <main className="container py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            
            {/* Suppliers */}
            <Route path="/suppliers" element={<SupplierList />} />
            <Route path="/suppliers/new" element={<SupplierForm />} />
            <Route path="/suppliers/:id/edit" element={<SupplierForm />} />
            
            {/* Shipments */}
            <Route path="/shipments" element={<ShipmentList />} />
            <Route path="/shipments/new" element={<ShipmentForm />} />
            <Route path="/shipments/:id/edit" element={<ShipmentForm />} />
            
            {/* Deliveries */}
            <Route path="/deliveries" element={<DeliveryList />} />
            <Route path="/deliveries/new" element={<DeliveryForm />} />
            <Route path="/deliveries/:id/edit" element={<DeliveryForm />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
      </div>
   
  );
}

export default App;
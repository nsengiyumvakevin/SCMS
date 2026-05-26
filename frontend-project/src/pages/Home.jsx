import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from "../services/api"

export default function Home() {
  const [stats, setStats] = useState({
    suppliers: 0,
    shipments: 0,
    deliveries: 0,
    pendingDeliveries: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [suppliersRes, shipmentsRes, deliveriesRes] = await Promise.all([
        api.get('/suppliers'),
        api.get('/shipments'),
        api.get('/deliveries')
      ]);

      const suppliers = Array.isArray(suppliersRes.data?.data)
        ? suppliersRes.data.data
        : Array.isArray(suppliersRes.data)
          ? suppliersRes.data
          : [];
      const shipments = Array.isArray(shipmentsRes.data?.data)
        ? shipmentsRes.data.data
        : Array.isArray(shipmentsRes.data)
          ? shipmentsRes.data
          : [];
      const deliveries = Array.isArray(deliveriesRes.data?.data)
        ? deliveriesRes.data.data
        : Array.isArray(deliveriesRes.data)
          ? deliveriesRes.data
          : [];

      setStats({
        suppliers: suppliers.length,
        shipments: shipments.length,
        deliveries: deliveries.length,
        pendingDeliveries: deliveries.filter(d => d.deliveryStatus === 'pending').length
      });
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch stats:', err);
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, link, icon }) => (
    <Link to={link} className="group block rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between gap-4">
        <div className="rounded-2xl bg-slate-100 p-4 text-2xl shadow-inner">{icon}</div>
        <span className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Summary</span>
      </div>
      <div className="mt-6">
        <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
        <p className="mt-2 text-4xl font-bold text-slate-900">{value}</p>
      </div>
    </Link>
  );

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Dashboard</h2>
          <p className="mt-2 text-slate-600">A quick overview of your suppliers, shipments, and deliveries.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/suppliers/new" className="btn">+ Add Supplier</Link>
          <Link to="/shipments/new" className="btn">+ Add Shipment</Link>
          <Link to="/deliveries/new" className="btn">+ Add Delivery</Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard title="Suppliers" value={stats.suppliers} link="/suppliers" icon="🏢" />
        <StatCard title="Shipments" value={stats.shipments} link="/shipments" icon="🚢" />
        <StatCard title="Deliveries" value={stats.deliveries} link="/deliveries" icon="📦" />
        <StatCard title="Pending" value={stats.pendingDeliveries} link="/deliveries" icon="⏳" />
      </div>

      <div className="card">
        <h3 className="text-xl font-semibold text-slate-900">Performance Insights</h3>
        <p className="mt-3 text-slate-600">Use the actions above to create new records quickly and keep your supply chain running smoothly.</p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center text-slate-600">
        <p className="font-medium">Delivery Management System v1.0</p>
        <p>Built with Node.js + Express + MongoDB + React + Vite</p>
      </div>
    </div>
  );
}
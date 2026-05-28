import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from "../../services/api";

export default function DeliveryList() {
  // ✅ Initialize with empty arrays (defensive)
  const [deliveries, setDeliveries] = useState([]);
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [deliveriesRes, shipmentsRes] = await Promise.all([
        api.get('/deliveries'),
        api.get('/shipments')
      ]);
      
      // Defensive: normalize both data shapes
      const deliveriesData = Array.isArray(deliveriesRes.data?.data)
        ? deliveriesRes.data.data
        : Array.isArray(deliveriesRes.data)
          ? deliveriesRes.data
          : [];
      const shipmentsData = Array.isArray(shipmentsRes.data?.data)
        ? shipmentsRes.data.data
        : Array.isArray(shipmentsRes.data)
          ? shipmentsRes.data
          : [];
      
      setDeliveries(deliveriesData);
      setShipments(shipmentsData);
    } catch (err) {
      console.error('Fetch error:', err);
      setError(err.response?.data?.error || err.message || 'Failed to fetch data');
      // ✅ Keep empty arrays on error to prevent undefined.length
      setDeliveries([]);
      setShipments([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this delivery?')) return;
    try {
      await api.delete(`/deliveries/${id}`);
      setDeliveries(prev => prev.filter(d => d._id !== id));
    } catch (err) {
      console.error('Delete error:', err);
      alert(err.response?.data?.error || 'Failed to delete delivery');
    }
  };

  // ✅ Safe lookup with optional chaining
  const getShipmentNumber = (shipmentId) => {
    if (!shipmentId) return 'N/A';
    if (typeof shipmentId === 'object' && shipmentId.shipmentNumber) {
      return `#${shipmentId.shipmentNumber}`;
    }
    if (!Array.isArray(shipments)) return 'N/A';
    const shipment = shipments.find(s => s._id === shipmentId);
    return shipment ? `#${shipment.shipmentNumber}` : 'N/A';
  };

  // ✅ Safe filtering with array check
  const filteredDeliveries = Array.isArray(deliveries)
    ? (filter === 'all' 
        ? deliveries 
        : deliveries.filter(d => d?.deliveryStatus === filter))
    : [];

  // ✅ Loading state check BEFORE accessing data
  if (loading) return <div className="loading">Loading deliveries...</div>;
  
  // ✅ Error state display
  if (error) {
    return (
      <div>
        <div className="error">⚠️ {error}</div>
        <button onClick={fetchData} className="btn mt-4">
          🔄 Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-slate-900">Deliveries</h2>
          <p className="text-slate-600 mt-1">Monitor delivery status and shipment assignments.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-2xl border border-slate-300 bg-slate-50 px-4 py-2 text-slate-700 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-transit">In Transit</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <Link to="/deliveries/new" className="btn">+ Add Delivery</Link>
        </div>
      </div>

      {/* ✅ Safe length check */}
      {!Array.isArray(filteredDeliveries) || filteredDeliveries.length === 0 ? (
        <div className="card">
          No deliveries found. <Link to="/deliveries/new">Create one</Link>
        </div>
      ) : (
        <div className="table-scroll">
          <table className="table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Date</th>
                <th>Shipment</th>
                <th>Quantity</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDeliveries.map(delivery => (
                <tr key={delivery._id}>
                  <td><strong>#{delivery.deliveryCode}</strong></td>
                  <td>{new Date(delivery.deliveryDate).toLocaleDateString()}</td>
                  <td>{getShipmentNumber(delivery.shipmentId)}</td>
                  <td>{delivery.quantityDelivered}</td>
                  <td>
                    <span className={`status-badge status-${delivery.deliveryStatus}`}>
                      {delivery.deliveryStatus}
                    </span>
                  </td>
                  <td className="actions">
                    <Link to={`/deliveries/${delivery._id}/edit`} className="btn btn-secondary">Edit</Link>
                    <button onClick={() => handleDelete(delivery._id)} className="btn btn-danger">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
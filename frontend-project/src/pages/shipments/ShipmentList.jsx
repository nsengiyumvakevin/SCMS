import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api'; //  this path matches your axios instance

export default function ShipmentList() {
  //  Initialize with empty arrays (defensive)
  const [shipments, setShipments] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchData();
  }, []);

  //  Properly defined async function
  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [shipmentsRes, suppliersRes] = await Promise.all([
        api.get('/shipments'),
        api.get('/suppliers')
      ]);
      
      // defensive: normalize both data shapes
      const shipmentsData = Array.isArray(shipmentsRes.data?.data)
        ? shipmentsRes.data.data
        : Array.isArray(shipmentsRes.data)
          ? shipmentsRes.data
          : [];
      const suppliersData = Array.isArray(suppliersRes.data?.data)
        ? suppliersRes.data.data
        : Array.isArray(suppliersRes.data)
          ? suppliersRes.data
          : [];
      
      setShipments(shipmentsData);
      setSuppliers(suppliersData);
    } catch (err) {
      console.error('Fetch error:', err);
      setError(err.response?.data?.error || err.message || 'Failed to fetch data');
      //  Keep empty arrays on error
      setShipments([]);
      setSuppliers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this shipment?')) return;
    try {
      await api.delete(`/shipments/${id}`);
      setShipments(prev => prev.filter(s => s._id !== id));
    } catch (err) {
      console.error('Delete error:', err);
      alert(err.response?.data?.error || 'Failed to delete shipment');
    }
  };

  //  Safe lookup with optional chaining
  const getSupplierName = (supplierId) => {
    if (!supplierId) return 'N/A';
    if (typeof supplierId === 'object' && supplierId.supplierName) {
      return supplierId.supplierName;
    }
    if (!Array.isArray(suppliers)) return 'N/A';
    const supplier = suppliers.find(s => s._id === supplierId);
    return supplier ? supplier.supplierName : 'N/A';
  };

  //  Safe filtering with array check
  const filteredShipments = Array.isArray(shipments)
    ? (filter === 'all' 
        ? shipments 
        : shipments.filter(s => s?.shipmentStatus === filter))
    : [];

  //  Loading state check BEFORE accessing data
  if (loading) return <div className="loading">Loading shipments...</div>;
  
  //  Error state with retry option
  if (error) {
    return (
      <div>
        <div className="error">⚠️ {error}</div>
        <button onClick={fetchData} className="btn mt-4">
           Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-slate-900">Shipments</h2>
          <p className="text-slate-600 mt-1">Track shipment routes and supplier assignments.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-2xl border border-slate-300 bg-slate-50 px-4 py-2 text-slate-700 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          >
            <option value="all">All Status</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="in-transit">In Transit</option>
            <option value="delivered">Delivered</option>
          </select>
          <Link to="/shipments/new" className="btn">+ Add Shipment</Link>
        </div>
      </div>

      {/*  Safe length check */}
      {!Array.isArray(filteredShipments) || filteredShipments.length === 0 ? (
        <div className="card">
          No shipments found. <Link to="/shipments/new" className="text-indigo-600 hover:underline">Create one</Link>
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Number</th>
                <th>Date</th>
                <th>Supplier</th>
                <th>Destination</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredShipments.map(shipment => (
                <tr key={shipment._id}>
                  <td><strong>#{shipment.shipmentNumber}</strong></td>
                  <td>{new Date(shipment.shipmentDate).toLocaleDateString()}</td>
                  <td>{getSupplierName(shipment.supplierId)}</td>
                  <td>{shipment.destination}</td>
                  <td>
                    <span className={`status-badge status-${shipment.shipmentStatus}`}>
                      {shipment.shipmentStatus}
                    </span>
                  </td>
                  <td className="actions">
                    <Link to={`/shipments/${shipment._id}/edit`} className="btn btn-secondary">Edit</Link>
                    <button onClick={() => handleDelete(shipment._id)} className="btn btn-danger">Delete</button>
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
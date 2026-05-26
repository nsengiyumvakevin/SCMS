import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';


export default function SupplierList() {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      const res = await api.get('/suppliers');
      const data = res.data?.data || res.data || [];
      setSuppliers(Array.isArray(data) ? data : []);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch suppliers');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this supplier?')) return;
    try {
      await api.delete(`/suppliers/${id}`);
      setSuppliers(suppliers.filter(s => s._id !== id));
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete supplier');
    }
  };

  if (loading) return <div className="loading">Loading suppliers...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-slate-900">Suppliers</h2>
          <p className="text-slate-600 mt-1">Manage supplier records and contact details.</p>
        </div>
        <Link to="/suppliers/new" className="btn">+ Add Supplier</Link>
      </div>

      {suppliers.length === 0 ? (
        <div className="card">No suppliers found. <Link to="/suppliers/new" className="text-indigo-600 hover:underline">Create one</Link></div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map(supplier => (
                <tr key={supplier._id}>
                  <td>{supplier.supplierCode}</td>
                  <td>{supplier.supplierName}</td>
                  <td>{supplier.email}</td>
                  <td>{supplier.telephone}</td>
                  <td>{supplier.address}</td>
                  <td className="actions">
                    <Link to={`/suppliers/${supplier._id}/edit`} className="btn btn-secondary">Edit</Link>
                    <button onClick={() => handleDelete(supplier._id)} className="btn btn-danger">Delete</button>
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
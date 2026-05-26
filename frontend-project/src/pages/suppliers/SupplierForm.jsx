import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../services/api'


export default function SupplierForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;
  
  const [formData, setFormData] = useState({
    supplierCode: '',
    supplierName: '',
    telephone: '',
    address: '',
    email: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEditing) {
      fetchSupplier();
    }
  }, [id]);

  const fetchSupplier = async () => {
    try {
      const res = await api.get(`/suppliers/${id}`);
      const data = res.data?.data || res.data;
      setFormData(data || {});
    } catch (err) {
      setError('Failed to load supplier');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      if (isEditing) {
        await api.put(`/suppliers/${id}`, formData);
      } else {
        await api.post('/suppliers', formData);
      }
      navigate('/suppliers');
    } catch (err) {
      setError(err.response?.data?.error || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-slate-900">{isEditing ? 'Edit' : 'Add'} Supplier</h2>
          <p className="text-slate-600 mt-1">Use this form to save supplier contact information.</p>
        </div>
      </div>

      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit} className="card space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="form-group">
            <label>Supplier Code *</label>
            <input
              type="number"
              name="supplierCode"
              value={formData.supplierCode}
              onChange={handleChange}
              required
              disabled={isEditing}
            />
          </div>
        
        <div className="form-group">
          <label>Supplier Name *</label>
          <input
            type="text"
            name="supplierName"
            value={formData.supplierName}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Telephone *</label>
          <input
            type="text"
            name="telephone"
            value={formData.telephone}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Address *</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
      </div>
        
        <div className="button-group">
          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Saving...' : (isEditing ? 'Update' : 'Create')}
          </button>
          <Link to="/suppliers" className="btn btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
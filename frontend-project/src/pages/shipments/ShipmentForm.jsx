import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../services/api'

export default function ShipmentForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;
  
  const [formData, setFormData] = useState({
    shipmentNumber: '',
    shipmentDate: new Date().toISOString().split('T')[0],
    shipmentStatus: 'processing',
    destination: '',
    supplierId: ''
  });
  
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const STATUS_OPTIONS = [
    { value: 'processing', label: 'Processing' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'in-transit', label: 'In Transit' },
    { value: 'delivered', label: 'Delivered' }
  ];

  useEffect(() => {
    fetchSuppliers();
    if (isEditing) {
      fetchShipment();
    }
  }, [id]);

  const fetchSuppliers = async () => {
    try {
      const res = await api.get('/suppliers');
      const data = res.data?.data || res.data || [];
      setSuppliers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to fetch suppliers:', err);
    }
  };

  const fetchShipment = async () => {
    try {
      const res = await api.get(`/shipments/${id}`);
      const data = res.data?.data || res.data;
      setFormData({
        ...data,
        shipmentDate: data?.shipmentDate?.split('T')[0] || ''
      });
    } catch (err) {
      setError('Failed to load shipment');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    
    try {
      const payload = {
        ...formData,
        shipmentDate: new Date(formData.shipmentDate),
        shipmentNumber: Number(formData.shipmentNumber),
        supplierId: formData.supplierId || null
      };

      if (isEditing) {
        await api.put(`/shipments/${id}`, payload);
      } else {
        await api.post('/shipments', payload);
      }
      navigate('/shipments');
    } catch (err) {
      setError(err.response?.data?.error || 'Operation failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-slate-900">{isEditing ? 'Edit' : 'Add'} Shipment</h2>
          <p className="text-slate-600 mt-1">Create or update shipment details quickly.</p>
        </div>
      </div>

      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit} className="card space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          
          <div className="form-group">
            <label>Shipment Number *</label>
            <input
              type="number"
              name="shipmentNumber"
              value={formData.shipmentNumber}
              onChange={handleChange}
              required
              disabled={isEditing}
              min="1"
            />
          </div>
          
          <div className="form-group">
            <label>Shipment Date *</label>
            <input
              type="date"
              name="shipmentDate"
              value={formData.shipmentDate}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Status *</label>
            <select
              name="shipmentStatus"
              value={formData.shipmentStatus}
              onChange={handleChange}
              required
            >
              {STATUS_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label>Destination *</label>
            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              required
              placeholder="e.g., New York, NY"
            />
          </div>
          
          <div className="form-group">
            <label>Supplier</label>
            <select
              name="supplierId"
              value={formData.supplierId || ''}
              onChange={handleChange}
            >
              <option value="">-- Select Supplier (Optional) --</option>
              {suppliers.map(supplier => (
                <option key={supplier._id} value={supplier._id}>
                  {supplier.supplierName} (#{supplier.supplierCode})
                </option>
              ))}
            </select>
          </div>
          
        </div>
        
        <div className="button-group">
          <button type="submit" className="btn" disabled={submitting}>
            {submitting ? 'Saving...' : (isEditing ? 'Update' : 'Create')}
          </button>
          <Link to="/shipments" className="btn btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
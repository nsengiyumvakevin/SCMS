import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../services/api'; 

export default function DeliveryForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;
  
  const [formData, setFormData] = useState({
    deliveryCode: '',
    deliveryDate: new Date().toISOString().split('T')[0],
    quantityDelivered: '',
    deliveryStatus: 'pending',
    shipmentId: ''
  });
  
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const STATUS_OPTIONS = [
    { value: 'pending', label: 'Pending' },
    { value: 'in-transit', label: 'In Transit' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  useEffect(() => {
    fetchShipments();
    if (isEditing) {
      fetchDelivery();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // ✅ FIXED: Safe fetchShipments with defensive checks
  const fetchShipments = async () => {
    try {
      console.log('Fetching shipments for dropdown...');
      const res = await api.get('/shipments');
      
      // 🔍 Debug: Log the actual response structure
      console.log('Shipments API response:', res.data);
      
      // ✅ Defensive: Extract data safely with fallbacks
      const shipmentsData = Array.isArray(res.data?.data) 
        ? res.data.data 
        : Array.isArray(res.data) 
          ? res.data 
          : [];
      
      console.log(`Found ${shipmentsData.length} shipments`);
      
      //  Filter only shipments that can be delivered to
      const availableShipments = shipmentsData.filter(s => 
        s?.shipmentStatus && ['shipped', 'in-transit', 'delivered'].includes(s.shipmentStatus)
      );
      
      console.log(` ${availableShipments.length} available for delivery`);
      setShipments(availableShipments);
    } catch (err) {
      console.error(' Failed to fetch shipments:', err);
      //  Fallback to empty array instead of crashing
      setShipments([]);
    }
  };

  const fetchDelivery = async () => {
    try {
      const res = await api.get(`/deliveries/${id}`);
      const data = res.data?.data || res.data; //  Handle both response structures
      
      if (!data) {
        throw new Error('No delivery data received');
      }
      
      setFormData({
        ...data,
        deliveryDate: data.deliveryDate ? new Date(data.deliveryDate).toISOString().split('T')[0] : '',
        quantityDelivered: data.quantityDelivered?.toString() || ''
      });
    } catch (err) {
      console.error('Failed to load delivery:', err);
      setError('Failed to load delivery. It may have been deleted.');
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
        deliveryDate: new Date(formData.deliveryDate),
        deliveryCode: Number(formData.deliveryCode),
        quantityDelivered: Number(formData.quantityDelivered),
        shipmentId: formData.shipmentId || null
      };

      if (isEditing) {
        await api.put(`/deliveries/${id}`, payload);
      } else {
        await api.post('/deliveries', payload);
      }
      navigate('/deliveries');
    } catch (err) {
      console.error('Submit error:', err);
      setError(err.response?.data?.error || err.message || 'Operation failed');
    } finally {
      setSubmitting(false);
    }
  };

  // ✅ Loading state for initial data fetch
  if (loading && isEditing) {
    return <div className="loading">Loading delivery...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-slate-900">{isEditing ? 'Edit' : 'Add'} Delivery</h2>
          <p className="text-slate-600 mt-1">Capture delivery details and link them to a shipment.</p>
        </div>
      </div>

      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit} className="card space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          
          <div className="form-group">
            <label>Delivery Code *</label>
            <input
              type="number"
              name="deliveryCode"
              value={formData.deliveryCode}
              onChange={handleChange}
              required
              disabled={isEditing}
              min="1"
            />
          </div>
          
          <div className="form-group">
            <label>Delivery Date *</label>
            <input
              type="date"
              name="deliveryDate"
              value={formData.deliveryDate}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Quantity Delivered *</label>
            <input
              type="number"
              name="quantityDelivered"
              value={formData.quantityDelivered}
              onChange={handleChange}
              required
              min="0"
              placeholder="Enter quantity"
            />
          </div>
          
          <div className="form-group">
            <label>Status *</label>
            <select
              name="deliveryStatus"
              value={formData.deliveryStatus}
              onChange={handleChange}
              required
            >
              {STATUS_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label>Linked Shipment</label>
            <select
              name="shipmentId"
              value={formData.shipmentId || ''}
              onChange={handleChange}
            >
              <option value="">-- Select Shipment (Optional) --</option>
              {Array.isArray(shipments) && shipments.map(shipment => (
                <option key={shipment._id} value={shipment._id}>
                  #{shipment.shipmentNumber} → {shipment.destination}
                </option>
              ))}
            </select>
            {Array.isArray(shipments) && shipments.length === 0 && (
              <small style={{ color: '#666', display: 'block', marginTop: '0.25rem' }}>
                No available shipments. Create a shipment with status "shipped" or "in-transit" first.
              </small>
            )}
          </div>
          
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          <button type="submit" className="btn" disabled={submitting}>
            {submitting ? 'Saving...' : (isEditing ? 'Update' : 'Create')}
          </button>
          <Link to="/deliveries" className="btn btn-secondary">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
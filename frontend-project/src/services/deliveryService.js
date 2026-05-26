import api from './api';

export const deliveryService = {
  getAll: () => api.get('/delivery'),
  create: (data) => api.post('/delivery', {
    deliveryCode: Number(data.deliveryCode),
    deliveryDate: data.deliveryDate,
    quantityDelivered: data.quantityDelivered,
    deliveryStatus: data.deliveryStatus,
    shipmentId: data.shipmentId || null
  }),
  updateStatus: (id, status) => api.patch(`/delivery/${id}/status`, { status }),
  delete: (id) => api.delete(`/delivery/${id}`),
};
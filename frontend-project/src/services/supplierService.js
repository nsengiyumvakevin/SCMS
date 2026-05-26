import api from './api';

export const supplierService = {
  getAll: () => api.get('/supplier'),
  getById: (id) => api.get(`/supplier/${id}`),
  create: (data) => api.post('/supplier', {
    supplierCode: Number(data.supplierCode),
    supplierName: data.supplierName,
    telephone: data.telephone,
    address: data.address,
    email: data.email
  }),
  update: (id, data) => api.put(`/supplier/${id}`, data),
  delete: (id) => api.delete(`/supplier/${id}`),
};
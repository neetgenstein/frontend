import http from './http';

export const productsApi = {
  list: (params = {}) => http.get('/products', { params }).then((r) => r.data),
  get: (id) => http.get(`/products/${id}`).then((r) => r.data),
  create: (data) => http.post('/products', data).then((r) => r.data),
  update: (id, data) => http.put(`/products/${id}`, data).then((r) => r.data),
  remove: (id) => http.delete(`/products/${id}`).then((r) => r.data),
};

import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (credentials) => api.post('/auth/login/', credentials),
  register: (userData) => api.post('/auth/register/', userData),
  getProfile: () => api.get('/auth/profile/'),
};

export const listingAPI = {
  getList: (params) => api.get('/listings/', { params }),
  getDetail: (id) => api.get(`/listings/${id}/`),
  create: (formData) => api.post('/listings/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  update: (id, formData) => api.patch(`/listings/${id}/`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  delete: (id) => api.delete(`/listings/${id}/`),
  getMyListings: () => api.get('/listings/my_listings/'),
  markSold: (id) => api.post(`/listings/${id}/mark_sold/`),
};

export const inquiryAPI = {
  send: (data) => api.post('/inquiries/', data),
  getList: () => api.get('/inquiries/'),
};

export const favoriteAPI = {
  getList: () => api.get('/favorites/'),
  toggle: (cowId) => api.post('/favorites/toggle/', { cow: cowId }),
};

export default api;

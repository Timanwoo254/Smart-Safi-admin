import axios from 'axios';
const API_BASE=import.meta.env.VITE_API_URL||'https://quicklean-backend-production.up.railway.app/api';
const api=axios.create({baseURL:API_BASE,timeout:15000});
api.interceptors.request.use(config=>{const t=localStorage.getItem('admin_token');if(t)config.headers.Authorization=`Bearer ${t}`;return config;});
api.interceptors.response.use(r=>r,err=>{if(err.response?.status===401){localStorage.removeItem('admin_token');localStorage.removeItem('admin_user');window.location.href='/login';}return Promise.reject(err);});
export const authAPI={login:d=>api.post('/auth/login',d),me:()=>api.get('/auth/me'),logout:()=>api.post('/auth/logout')};
export const adminAPI={
  getAnalytics:p=>api.get('/admin/analytics',{params:{period:p}}),
  getLaundromats:p=>api.get('/admin/laundromats',{params:p}),
  getOrders:p=>api.get('/orders',{params:p}),
  getUsers:p=>api.get('/admin/users',{params:p}),
  updateUser:(id,d)=>api.patch(`/admin/users/${id}`,d),
  getDisbursements:p=>api.get('/admin/disbursements',{params:p}),
  getAdminFees:p=>api.get('/admin/admin-fees',{params:p}),
  generateFees:p=>api.post('/admin/admin-fees/generate',{billing_period:p}),
  collectFee:id=>api.post(`/admin/admin-fees/${id}/collect`),
  waiveFee:id=>api.patch(`/admin/admin-fees/${id}/waive`),
  createLaundromat:d=>api.post('/laundromats',d),
  updateLaundromat:(id,d)=>api.patch(`/laundromats/${id}`,d),
  deleteLaundromat:id=>api.delete(`/laundromats/${id}`),
  addStaff:(id,d)=>api.post(`/laundromats/${id}/staff`,d),
  inviteLaundromatStaff:(id,d)=>api.post(`/laundromats/${id}/staff/invite`,d),
  getLaundromatStaff:id=>api.get(`/laundromats/${id}/staff`),
  getAuditLog:p=>api.get('/admin/audit-log',{params:p}),
};
export default api;

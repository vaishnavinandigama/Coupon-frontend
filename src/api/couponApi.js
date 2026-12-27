import axiosInstance from './axiosInstance';

export const getCoupons = async (filters = {}) => {
  const response = await axiosInstance.get('/coupons', { params: filters });
  return response.data;
};

export const getCouponById = async (id) => {
  const response = await axiosInstance.get(`/coupons/${id}`);
  return response.data;
};

export const uploadCoupon = async (formData) => {
  const response = await axiosInstance.post('/coupons', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};
export const extractCoupon = async (file) => {
  const data = new FormData();
  data.append('screenshot', file);
  const response = await axiosInstance.post('/coupons/extract', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data.fields;
};
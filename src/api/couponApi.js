import axiosInstance from './axiosInstance';

export const getCoupons = async (filters = {}) => {
  const response = await axiosInstance.get('/coupons', { params: filters });
  return response.data;
};

export const getCouponById = async (id) => {
  const response = await axiosInstance.get(`/coupons/${id}`);
  return response.data;
};
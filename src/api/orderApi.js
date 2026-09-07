import axiosInstance from './axiosInstance';

export const purchaseCoupon = async (couponId) => {
  const response = await axiosInstance.post('/orders', { couponId });
  return response.data;
};
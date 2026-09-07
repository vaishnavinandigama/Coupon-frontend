import axiosInstance from './axiosInstance';

export const getSellerDashboard = async () => {
  const response = await axiosInstance.get('/dashboard/seller');
  return response.data;
};

export const getBuyerDashboard = async () => {
  const response = await axiosInstance.get('/dashboard/buyer');
  return response.data;
};
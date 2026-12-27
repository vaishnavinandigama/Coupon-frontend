import axiosInstance from './axiosInstance';

export const startPurchase = async (couponId) => {
  const response = await axiosInstance.post('/orders', { couponId });
  return response.data.checkout;
};

export const verifyPayment = async (payment) => {
  const response = await axiosInstance.post('/orders/verify', payment);
  return response.data.order;
};

export const cancelPurchase = async (razorpayOrderId) => {
  await axiosInstance.post('/orders/cancel', { razorpayOrderId });
};

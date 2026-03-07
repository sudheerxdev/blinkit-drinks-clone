import api from '../utils/api';

export const createOrder = async (orderData) => {
  return await api.post('/orders', orderData);
};

export const getOrderById = async (id) => {
  return await api.get(`/orders/${id}`);
};

export const getOrderByNumber = async (orderNumber) => {
  return await api.get(`/orders/number/${orderNumber}`);
};

import api from '../utils/api';

export const getProducts = async (params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  return await api.get(`/products?${queryString}`);
};

export const getProductById = async (id) => {
  return await api.get(`/products/${id}`);
};

export const getProductsByCategory = async (slug, params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  return await api.get(`/products/category/${slug}?${queryString}`);
};

export const searchProducts = async (query, params = {}) => {
  return await getProducts({ ...params, search: query });
};

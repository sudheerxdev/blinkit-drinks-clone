import api from '../utils/api';

export const getCategories = async () => {
  return await api.get('/categories');
};

export const getCategoryBySlug = async (slug) => {
  return await api.get(`/categories/slug/${slug}`);
};

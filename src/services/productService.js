import { bestSellingProducts, popularProducts } from '../data/products';
import { getProductById, searchProducts } from '../data/productCatalog';
import { testimonials } from '../data/testimonials';
import { apiGet } from './apiClient';

export async function getPopularProducts() {
  const data = await apiGet('/products/popular');
  return data ?? popularProducts;
}

export async function getBestSellingProducts() {
  const data = await apiGet('/products/best-selling');
  return data ?? bestSellingProducts;
}

export async function getTestimonials() {
  const data = await apiGet('/testimonials');
  return data ?? testimonials;
}

export async function fetchProductById(id) {
  const data = await apiGet(`/products/${id}`);
  return data ?? getProductById(id);
}

export async function fetchSearchResults(query) {
  const data = await apiGet(`/products/search?q=${encodeURIComponent(query)}`);
  return data ?? searchProducts(query);
}

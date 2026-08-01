import { bestSellingProducts, popularProducts } from '../data/products';
import { testimonials } from '../data/testimonials';
import {
  getBestSellingProducts,
  getPopularProducts,
  getTestimonials,
} from './productService';

describe('productService', () => {
  const originalApiUrl = process.env.REACT_APP_API_URL;

  afterEach(() => {
    process.env.REACT_APP_API_URL = originalApiUrl;
    jest.restoreAllMocks();
  });

  test('returns mock popular products when API is not configured', async () => {
    delete process.env.REACT_APP_API_URL;

    await expect(getPopularProducts()).resolves.toEqual(popularProducts);
  });

  test('returns mock best selling products when API is not configured', async () => {
    delete process.env.REACT_APP_API_URL;

    await expect(getBestSellingProducts()).resolves.toEqual(bestSellingProducts);
  });

  test('returns mock testimonials when API is not configured', async () => {
    delete process.env.REACT_APP_API_URL;

    await expect(getTestimonials()).resolves.toEqual(testimonials);
  });
});

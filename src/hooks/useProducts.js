import { useEffect, useState } from 'react';
import { bestSellingProducts, popularProducts } from '../data/products';
import { testimonials } from '../data/testimonials';
import { hasApiConfigured } from '../services/apiClient';
import {
  getBestSellingProducts,
  getPopularProducts,
  getTestimonials,
} from '../services/productService';

function useAsyncData(fetcher, fallback) {
  const shouldFetch = hasApiConfigured();
  const [data, setData] = useState(fallback);
  const [loading, setLoading] = useState(shouldFetch);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!shouldFetch) {
      return undefined;
    }

    let cancelled = false;

    fetcher()
      .then((result) => {
        if (!cancelled) {
          setData(result);
        }
      })
      .catch((fetchError) => {
        if (!cancelled) {
          setError(fetchError.message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [fetcher, shouldFetch]);

  return { data, loading, error };
}

export function usePopularProducts() {
  return useAsyncData(getPopularProducts, popularProducts);
}

export function useBestSellingProducts() {
  return useAsyncData(getBestSellingProducts, bestSellingProducts);
}

export function useTestimonials() {
  return useAsyncData(getTestimonials, testimonials);
}

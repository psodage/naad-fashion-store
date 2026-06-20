import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Container from '../components/layout/Container';
import ProductGrid from '../components/product/ProductGrid';
import ProductGridSkeleton from '../components/ui/ProductGridSkeleton';
import { searchProducts } from '../data/productCatalog';
import { useAddToCart } from '../hooks/useAddToCart';
import { fetchSearchResults } from '../services/productService';
import { hasApiConfigured } from '../services/apiClient';

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';
  const addToCart = useAddToCart();
  const [results, setResults] = useState(() => searchProducts(query));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!hasApiConfigured()) {
      setResults(searchProducts(query));
      return undefined;
    }

    let cancelled = false;
    setLoading(true);

    fetchSearchResults(query)
      .then((data) => {
        if (!cancelled) {
          setResults(data);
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
  }, [query]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const nextQuery = formData.get('q')?.toString().trim() ?? '';

    if (nextQuery) {
      setSearchParams({ q: nextQuery });
    } else {
      setSearchParams({});
    }
  };

  return (
    <Container className="py-12 md:py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Search</h1>
        <form onSubmit={handleSubmit} className="mt-6 flex gap-3">
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search shoes by name or category..."
            aria-label="Search products"
            className="flex-1 border border-gray-200 px-4 py-3 text-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
          />
          <button
            type="submit"
            className="bg-black px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800"
          >
            Search
          </button>
        </form>
      </div>

      <div className="mt-12">
        <p className="mb-8 text-sm text-gray-600">
          {query
            ? `${results.length} result${results.length === 1 ? '' : 's'} for "${query}"`
            : `${results.length} products available`}
        </p>

        {loading ? (
          <ProductGridSkeleton />
        ) : results.length > 0 ? (
          <ProductGrid products={results} onAddToCart={addToCart} />
        ) : (
          <p className="py-12 text-center text-gray-500">
            No products match your search. Try a different keyword.
          </p>
        )}
      </div>
    </Container>
  );
}

export default SearchPage;

import Container from '../layout/Container';
import SectionTitle from '../ui/SectionTitle';
import FilterTabs from '../ui/FilterTabs';
import ProductGrid from '../product/ProductGrid';
import ProductGridSkeleton from '../ui/ProductGridSkeleton';
import useProductFilter from '../../hooks/useProductFilter';
import { useAddToCart } from '../../hooks/useAddToCart';
import { useBestSellingProducts } from '../../hooks/useProducts';

function BestSelling() {
  const addToCart = useAddToCart();
  const { data: products, loading, error } = useBestSellingProducts();
  const { activeCategory, setActiveCategory, filteredProducts, tabs } =
    useProductFilter(products);

  return (
    <section id="collection" className="bg-white py-16 md:py-20">
      <Container>
        <SectionTitle title="Best Selling" className="mb-8 md:mb-10" />

        <FilterTabs
          tabs={tabs}
          activeTab={activeCategory}
          onChange={setActiveCategory}
          className="mb-10 md:mb-12"
        />

        {loading && (
          <div aria-live="polite" aria-busy="true">
            <span className="sr-only">Loading best selling products</span>
            <ProductGridSkeleton />
          </div>
        )}

        {!loading && error && (
          <p className="py-12 text-center text-sm text-red-600" role="alert">
            Unable to load products. Please try again later.
          </p>
        )}

        {!loading && !error && (
          <ProductGrid products={filteredProducts} onAddToCart={addToCart} />
        )}
      </Container>
    </section>
  );
}

export default BestSelling;

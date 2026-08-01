import { Link } from 'react-router-dom';
import Container from '../layout/Container';
import Button from '../ui/Button';
import SectionHeader from '../ui/SectionHeader';
import ProductSlider from '../product/ProductSlider';
import ProductSliderSkeleton from '../ui/ProductSliderSkeleton';
import { useAddToCart } from '../../hooks/useAddToCart';
import { usePopularProducts } from '../../hooks/useProducts';

function PopularProducts() {
  const addToCart = useAddToCart();
  const { data: products, loading, error } = usePopularProducts();

  return (
    <section id="shop" className="bg-white py-16 md:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
          <SectionHeader
            eyebrow="Our trending shoes"
            title="Most Popular Products"
            description="Explore our hand-picked favorites — the styles everyone is talking about this season."
          >
            <Link to="/shop">
              <Button>Explore</Button>
            </Link>
          </SectionHeader>

          {loading && (
            <div aria-live="polite" aria-busy="true">
              <span className="sr-only">Loading popular products</span>
              <ProductSliderSkeleton />
            </div>
          )}

          {!loading && error && (
            <p className="text-sm text-red-600" role="alert">
              Unable to load products. Please try again later.
            </p>
          )}

          {!loading && !error && (
            <ProductSlider products={products} onAddToCart={addToCart} />
          )}
        </div>
      </Container>
    </section>
  );
}

export default PopularProducts;

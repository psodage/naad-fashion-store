import Container from '../components/layout/Container';
import AnimatedSection from '../components/ui/AnimatedSection';
import PopularProducts from '../components/sections/PopularProducts';

function ShopPage() {
  return (
    <>
      <Container className="py-12 md:py-16">
        <AnimatedSection>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-gray-500">
              Shop all
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
              Trending Footwear
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 md:text-base">
              Browse our most popular styles and add your favorites to the cart.
            </p>
          </div>
        </AnimatedSection>
      </Container>
      <PopularProducts />
    </>
  );
}

export default ShopPage;

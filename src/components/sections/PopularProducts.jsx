import Container from '../layout/Container';
import Button from '../ui/Button';
import SectionHeader from '../ui/SectionHeader';
import ProductSlider from '../product/ProductSlider';
import { popularProducts } from '../../data/products';

function PopularProducts() {
  return (
    <section id="shop" className="bg-white py-16 md:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
          <SectionHeader
            eyebrow="Our trending shoes"
            title="Most Popular Products"
            description="Explore our hand-picked favorites — the styles everyone is talking about this season."
          >
            <Button>Explore</Button>
          </SectionHeader>

          <ProductSlider products={popularProducts} />
        </div>
      </Container>
    </section>
  );
}

export default PopularProducts;

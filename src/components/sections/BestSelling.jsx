import Container from '../layout/Container';
import SectionTitle from '../ui/SectionTitle';
import FilterTabs from '../ui/FilterTabs';
import ProductGrid from '../product/ProductGrid';
import useProductFilter from '../../hooks/useProductFilter';
import { useCart } from '../../context/CartContext';
import { bestSellingProducts } from '../../data/products';

function BestSelling() {
  const { addToCart } = useCart();
  const { activeCategory, setActiveCategory, filteredProducts, tabs } =
    useProductFilter(bestSellingProducts);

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

        <ProductGrid products={filteredProducts} onAddToCart={addToCart} />
      </Container>
    </section>
  );
}

export default BestSelling;

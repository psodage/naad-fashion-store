import { ChevronLeft, ChevronRight } from 'lucide-react';
import useCarousel from '../../hooks/useCarousel';
import IconButton from '../ui/IconButton';
import SmallProductCard from './SmallProductCard';

function ProductSlider({ products, onAddToCart }) {
  const { scrollRef, scrollLeft, scrollRight, canScrollLeft, canScrollRight } =
    useCarousel();

  return (
    <div className="flex items-center gap-2 md:gap-4">
      <IconButton
        icon={ChevronLeft}
        ariaLabel="Previous products"
        onClick={scrollLeft}
        disabled={!canScrollLeft}
        className={`hidden shrink-0 sm:inline-flex ${!canScrollLeft ? 'cursor-not-allowed opacity-30' : ''}`}
      />

      <div
        ref={scrollRef}
        className="scrollbar-hide flex flex-1 snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 md:gap-6"
      >
        {products.map((product) => (
          <SmallProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      <IconButton
        icon={ChevronRight}
        ariaLabel="Next products"
        onClick={scrollRight}
        disabled={!canScrollRight}
        className={`hidden shrink-0 sm:inline-flex ${!canScrollRight ? 'cursor-not-allowed opacity-30' : ''}`}
      />
    </div>
  );
}

export default ProductSlider;

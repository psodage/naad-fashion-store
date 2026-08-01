import { useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import useCarousel from '../../hooks/useCarousel';
import IconButton from '../ui/IconButton';
import SmallProductCard from './SmallProductCard';

function ProductSlider({ products, onAddToCart }) {
  const { scrollRef, scrollLeft, scrollRight, canScrollLeft, canScrollRight } =
    useCarousel();

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        scrollLeft();
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        scrollRight();
      }
    },
    [scrollLeft, scrollRight]
  );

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
        role="region"
        aria-label="Popular products carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="scrollbar-hide -mx-4 flex flex-1 snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2 touch-pan-x md:mx-0 md:gap-6 md:px-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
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

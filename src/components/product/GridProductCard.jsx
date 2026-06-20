import { formatPrice } from '../ui/PriceTag';
import Badge from '../ui/Badge';
import AddToCartButton from '../ui/AddToCartButton';
import { getProductImage } from '../../utils/getProductImage';

function GridProductCard({ product, onAddToCart }) {
  return (
    <article className="group relative border border-gray-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      {product.isNew && <Badge className="absolute left-4 top-4 z-10">NEW</Badge>}

      <div className="mb-4 flex aspect-square items-center justify-center overflow-hidden bg-brand-gray-100 p-6">
        <img
          src={getProductImage(product.image)}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex items-end justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-gray-900 md:text-base">
            {product.name}
          </h3>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-black md:text-base">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through md:text-sm">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
        <AddToCartButton
          ariaLabel={`Add ${product.name} to cart`}
          onClick={() => onAddToCart?.(product)}
        />
      </div>
    </article>
  );
}

export default GridProductCard;

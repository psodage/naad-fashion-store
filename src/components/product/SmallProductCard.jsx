import { Link } from 'react-router-dom';
import { formatPrice } from '../ui/PriceTag';
import AddToCartButton from '../ui/AddToCartButton';
import { getProductImage } from '../../utils/getProductImage';

function SmallProductCard({ product, onAddToCart }) {
  return (
    <article className="group w-[180px] shrink-0 snap-start transition-transform duration-300 hover:-translate-y-1 sm:w-[200px] md:w-[220px]">
      <Link
        to={`/product/${product.id}`}
        className="mb-4 block aspect-square overflow-hidden bg-brand-gray-100 p-4"
      >
        <img
          src={getProductImage(product.image)}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex items-end justify-between gap-2">
        <div className="min-w-0">
          <Link
            to={`/product/${product.id}`}
            className="block truncate text-sm font-medium text-gray-900 hover:text-black"
          >
            {product.name}
          </Link>
          <p className="mt-0.5 text-sm font-bold text-black">
            {formatPrice(product.price)}
          </p>
        </div>
        <AddToCartButton
          ariaLabel={`Add ${product.name} to cart`}
          onClick={() => onAddToCart?.(product)}
        />
      </div>
    </article>
  );
}

export default SmallProductCard;

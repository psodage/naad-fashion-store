import { formatPrice } from '../ui/PriceTag';
import AddToCartButton from '../ui/AddToCartButton';
import { getProductImage } from '../../utils/getProductImage';

function SmallProductCard({ product, onAddToCart }) {
  return (
    <article className="w-[180px] shrink-0 snap-start sm:w-[200px] md:w-[220px]">
      <div className="mb-4 flex aspect-square items-center justify-center bg-brand-gray-100 p-4">
        <img
          src={getProductImage(product.image)}
          alt={product.name}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="flex items-end justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-gray-900">
            {product.name}
          </h3>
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

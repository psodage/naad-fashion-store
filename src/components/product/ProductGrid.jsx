import GridProductCard from './GridProductCard';

function ProductGrid({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <p className="py-12 text-center text-sm text-gray-500">
        No products found in this category.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <GridProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductGrid;

export function formatPrice(price) {
  return `₹ ${price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function PriceTag({ name, price, className = '' }) {
  return (
    <div className={`text-right ${className}`}>
      {name && (
        <p className="text-sm font-medium text-gray-800 md:text-base">{name}</p>
      )}
      <p className="text-base font-bold text-black md:text-lg">{formatPrice(price)}</p>
    </div>
  );
}

export default PriceTag;

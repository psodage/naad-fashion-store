import { formatPrice } from '../ui/PriceTag';
import { calculateShipping } from '../../utils/orderUtils';

function OrderSummary({ items, subtotal, className = '' }) {
  const shipping = calculateShipping(subtotal);
  const total = subtotal + shipping;

  return (
    <aside className={`border border-gray-100 bg-brand-gray-100 p-6 ${className}`}>
      <h2 className="text-lg font-semibold">Order Summary</h2>

      <ul className="mt-4 space-y-3 border-b border-gray-200 pb-4">
        {items.map((item) => (
          <li key={item.id} className="flex items-start justify-between gap-3 text-sm">
            <span className="text-gray-700">
              {item.name} <span className="text-gray-500">x{item.quantity}</span>
            </span>
            <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Shipping</span>
          <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
        </div>
        <div className="flex items-center justify-between border-t border-gray-200 pt-2 text-base font-bold">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>

      {shipping === 0 && (
        <p className="mt-3 text-xs text-green-700">You unlocked free shipping!</p>
      )}
    </aside>
  );
}

export default OrderSummary;

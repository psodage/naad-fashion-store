import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import Container from '../components/layout/Container';
import Button from '../components/ui/Button';
import { formatPrice } from '../components/ui/PriceTag';
import { useCart } from '../context/CartContext';
import { getProductImage } from '../utils/getProductImage';

function CartPage() {
  const { items, totalItems, totalPrice, updateQuantity, removeFromCart, clearCart } =
    useCart();

  if (items.length === 0) {
    return (
      <Container className="py-20 text-center">
        <h1 className="text-3xl font-bold">Your Cart</h1>
        <p className="mt-3 text-gray-600">Your cart is empty.</p>
        <Link to="/shop" className="mt-8 inline-block">
          <Button>Continue Shopping</Button>
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-12 md:py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold md:text-4xl">Your Cart</h1>
          <p className="mt-2 text-sm text-gray-600">
            {totalItems} {totalItems === 1 ? 'item' : 'items'}
          </p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-sm font-medium text-gray-600 underline-offset-4 hover:text-black hover:underline"
        >
          Clear cart
        </button>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <ul className="divide-y divide-gray-100">
          {items.map((item) => (
            <li key={item.id} className="flex gap-4 py-6 first:pt-0">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center bg-brand-gray-100 p-3">
                <img
                  src={getProductImage(item.image)}
                  alt={item.name}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-medium text-gray-900">{item.name}</h2>
                    <p className="mt-1 text-sm font-bold">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${item.name} from cart`}
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-500 transition-colors hover:text-black"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="inline-flex h-8 w-8 items-center justify-center border border-gray-200 transition-colors hover:border-black"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="min-w-[2rem] text-center text-sm font-medium">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${item.name}`}
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="inline-flex h-8 w-8 items-center justify-center border border-gray-200 transition-colors hover:border-black"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit border border-gray-100 bg-brand-gray-100 p-6">
          <h2 className="text-lg font-semibold">Order Summary</h2>
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-bold">{formatPrice(totalPrice)}</span>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            Shipping and taxes calculated at checkout.
          </p>
          <Link to="/checkout" className="mt-6 block w-full">
            <Button className="w-full">Proceed to Checkout</Button>
          </Link>
          <Link
            to="/shop"
            className="mt-4 block text-center text-sm font-medium text-gray-700 hover:text-black"
          >
            Continue Shopping
          </Link>
        </aside>
      </div>
    </Container>
  );
}

export default CartPage;

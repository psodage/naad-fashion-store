import { Link } from 'react-router-dom';
import Container from '../components/layout/Container';
import Button from '../components/ui/Button';
import { formatPrice } from '../components/ui/PriceTag';
import { loadOrders } from '../utils/orderUtils';

function OrdersPage() {
  const orders = loadOrders();

  if (orders.length === 0) {
    return (
      <Container className="py-20 text-center">
        <h1 className="text-3xl font-bold">Your Orders</h1>
        <p className="mt-3 text-gray-600">You have not placed any orders yet.</p>
        <Link to="/shop" className="mt-8 inline-block">
          <Button>Start Shopping</Button>
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-12 md:py-16">
      <h1 className="text-3xl font-bold md:text-4xl">Your Orders</h1>
      <p className="mt-2 text-sm text-gray-600">
        Guest order history saved on this device.
      </p>

      <ul className="mt-10 divide-y divide-gray-100">
        {orders.map((order) => (
          <li key={order.id} className="flex flex-wrap items-center justify-between gap-4 py-6">
            <div>
              <p className="font-medium text-gray-900">{order.id}</p>
              <p className="mt-1 text-sm text-gray-600">
                {new Date(order.createdAt).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}{' '}
                · {order.items.length} item{order.items.length === 1 ? '' : 's'}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-bold">{formatPrice(order.total)}</span>
              <Link
                to={`/order-confirmation/${order.id}`}
                className="text-sm font-medium text-black underline-offset-4 hover:underline"
              >
                View details
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </Container>
  );
}

export default OrdersPage;

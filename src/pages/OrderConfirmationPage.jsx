import { Link, useLocation, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import Container from '../components/layout/Container';
import OrderSummary from '../components/checkout/OrderSummary';
import Button from '../components/ui/Button';
import { formatPrice } from '../components/ui/PriceTag';
import { getOrderById } from '../utils/orderUtils';

function OrderConfirmationPage() {
  const { orderId } = useParams();
  const location = useLocation();
  const order = location.state?.order ?? getOrderById(orderId);

  if (!order) {
    return (
      <Container className="py-20 text-center">
        <h1 className="text-3xl font-bold">Order not found</h1>
        <p className="mt-3 text-gray-600">
          We could not find details for this order.
        </p>
        <Link to="/shop" className="mt-8 inline-block">
          <Button>Continue Shopping</Button>
        </Link>
      </Container>
    );
  }

  const paymentLabel =
    order.paymentMethod === 'upi' ? 'UPI (Pay on delivery)' : 'Cash on Delivery';

  return (
    <Container className="py-12 md:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <CheckCircle2
          size={56}
          className="mx-auto text-green-600"
          aria-hidden="true"
        />
        <h1 className="mt-4 text-3xl font-bold md:text-4xl">Order Confirmed!</h1>
        <p className="mt-3 text-sm text-gray-600 md:text-base">
          Thank you for your purchase. Your order{' '}
          <span className="font-semibold text-black">{order.id}</span> has been
          placed successfully.
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-4xl gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6 border border-gray-100 p-6">
          <div>
            <h2 className="text-lg font-semibold">Shipping to</h2>
            <address className="mt-3 not-italic text-sm leading-relaxed text-gray-600">
              {order.shippingDetails.fullName}
              <br />
              {order.shippingDetails.address}
              <br />
              {order.shippingDetails.city}, {order.shippingDetails.state}{' '}
              {order.shippingDetails.pincode}
              <br />
              {order.shippingDetails.phone}
              <br />
              {order.shippingDetails.email}
            </address>
          </div>

          <div>
            <h2 className="text-lg font-semibold">Payment</h2>
            <p className="mt-2 text-sm text-gray-600">{paymentLabel}</p>
          </div>

          <div>
            <h2 className="text-lg font-semibold">Order total</h2>
            <p className="mt-2 text-2xl font-bold">{formatPrice(order.total)}</p>
          </div>
        </div>

        <OrderSummary items={order.items} subtotal={order.subtotal} />
      </div>

      <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-4">
        <Link to="/orders">
          <Button variant="secondary">View Orders</Button>
        </Link>
        <Link to="/shop">
          <Button>Continue Shopping</Button>
        </Link>
      </div>
    </Container>
  );
}

export default OrderConfirmationPage;

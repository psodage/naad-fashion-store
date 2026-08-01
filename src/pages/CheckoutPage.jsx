import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import Container from '../components/layout/Container';
import CheckoutForm from '../components/checkout/CheckoutForm';
import OrderSummary from '../components/checkout/OrderSummary';
import { useCart } from '../context/CartContext';
import { createOrder, saveOrder, validateCheckoutForm } from '../utils/orderUtils';

const initialFormData = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
  paymentMethod: 'cod',
};

function CheckoutPage() {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCart();
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined, paymentMethod: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateCheckoutForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    const order = createOrder({
      items,
      subtotal: totalPrice,
      shippingDetails: {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        city: formData.city.trim(),
        state: formData.state.trim(),
        pincode: formData.pincode.trim(),
      },
      paymentMethod: formData.paymentMethod,
    });

    saveOrder(order);
    clearCart();
    navigate(`/order-confirmation/${order.id}`, { state: { order }, replace: true });
  };

  return (
    <Container className="py-12 md:py-16">
      <div className="mb-8">
        <h1 className="text-3xl font-bold md:text-4xl">Checkout</h1>
        <p className="mt-2 text-sm text-gray-600">
          Complete your shipping details to place the order.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <CheckoutForm
          formData={formData}
          errors={errors}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />

        <div className="space-y-4">
          <OrderSummary items={items} subtotal={totalPrice} className="h-fit" />
          <Link to="/cart" className="block text-center text-sm text-gray-600 hover:text-black">
            Back to cart
          </Link>
          {isSubmitting && (
            <p className="text-center text-sm text-gray-500" aria-live="polite">
              Processing your order...
            </p>
          )}
        </div>
      </div>
    </Container>
  );
}

export default CheckoutPage;

const ORDERS_STORAGE_KEY = 'slick-orders';

export function generateOrderId() {
  return `SLK-${Date.now().toString(36).toUpperCase()}`;
}

export function calculateShipping(subtotal) {
  return subtotal >= 3000 ? 0 : 199;
}

export function calculateOrderTotal(subtotal) {
  return subtotal + calculateShipping(subtotal);
}

export function loadOrders() {
  try {
    const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function saveOrder(order) {
  const orders = loadOrders();
  orders.unshift(order);
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders.slice(0, 20)));
}

export function getOrderById(orderId) {
  return loadOrders().find((order) => order.id === orderId) ?? null;
}

export function createOrder({ items, subtotal, shippingDetails, paymentMethod }) {
  const shipping = calculateShipping(subtotal);
  const total = subtotal + shipping;

  return {
    id: generateOrderId(),
    createdAt: new Date().toISOString(),
    items,
    subtotal,
    shipping,
    total,
    shippingDetails,
    paymentMethod,
    status: 'confirmed',
  };
}

export function validateCheckoutForm(formData) {
  const errors = {};

  if (!formData.fullName.trim()) {
    errors.fullName = 'Full name is required';
  }

  if (!formData.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = 'Enter a valid email address';
  }

  if (!formData.phone.trim()) {
    errors.phone = 'Phone number is required';
  }

  if (!formData.address.trim()) {
    errors.address = 'Address is required';
  }

  if (!formData.city.trim()) {
    errors.city = 'City is required';
  }

  if (!formData.state.trim()) {
    errors.state = 'State is required';
  }

  if (!formData.pincode.trim()) {
    errors.pincode = 'Pincode is required';
  } else if (!/^\d{6}$/.test(formData.pincode.trim())) {
    errors.pincode = 'Enter a valid 6-digit pincode';
  }

  if (!formData.paymentMethod) {
    errors.paymentMethod = 'Select a payment method';
  }

  return errors;
}

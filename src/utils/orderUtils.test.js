import {
  calculateOrderTotal,
  calculateShipping,
  createOrder,
  saveOrder,
  validateCheckoutForm,
} from './orderUtils';

describe('orderUtils', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('calculates shipping and order total', () => {
    expect(calculateShipping(2500)).toBe(199);
    expect(calculateShipping(3500)).toBe(0);
    expect(calculateOrderTotal(2500)).toBe(2699);
  });

  test('validates checkout form fields', () => {
    const errors = validateCheckoutForm({
      fullName: '',
      email: 'invalid',
      phone: '',
      address: '',
      city: '',
      state: '',
      pincode: '12',
      paymentMethod: '',
    });

    expect(errors.fullName).toBeTruthy();
    expect(errors.email).toBeTruthy();
    expect(errors.pincode).toBeTruthy();
    expect(errors.paymentMethod).toBeTruthy();
  });

  test('creates and saves an order', () => {
    const order = createOrder({
      items: [{ id: 1, name: 'Test Shoe', price: 1000, quantity: 1 }],
      subtotal: 1000,
      shippingDetails: {
        fullName: 'Jane Doe',
        email: 'jane@example.com',
        phone: '9876543210',
        address: '123 Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
      },
      paymentMethod: 'cod',
    });

    saveOrder(order);

    expect(order.id).toMatch(/^SLK-/);
    expect(order.total).toBe(1199);
    expect(JSON.parse(localStorage.getItem('slick-orders'))).toHaveLength(1);
  });
});

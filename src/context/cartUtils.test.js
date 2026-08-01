import {
  createCartItem,
  getCartTotals,
  loadCartFromStorage,
  saveCartToStorage,
} from './cartUtils';

describe('cartUtils', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('creates a cart item from product data', () => {
    expect(
      createCartItem({ id: 1, name: 'Test Shoe', price: 1000, image: '/shoe.svg' })
    ).toEqual({
      id: 1,
      name: 'Test Shoe',
      price: 1000,
      image: '/shoe.svg',
      quantity: 1,
    });
  });

  test('calculates cart totals', () => {
    const totals = getCartTotals([
      { id: 1, price: 1000, quantity: 2 },
      { id: 2, price: 500, quantity: 1 },
    ]);

    expect(totals).toEqual({ totalItems: 3, totalPrice: 2500 });
  });

  test('persists cart data in localStorage', () => {
    const items = [{ id: 1, name: 'Test', price: 999, image: null, quantity: 1 }];
    saveCartToStorage(items);
    expect(loadCartFromStorage()).toEqual(items);
  });
});

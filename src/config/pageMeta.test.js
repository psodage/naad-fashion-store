import { getRouteMeta } from './pageMeta';

describe('pageMeta', () => {
  test('returns home page metadata', () => {
    expect(getRouteMeta('/').title).toContain('Slick');
  });

  test('returns shop and collection metadata', () => {
    expect(getRouteMeta('/shop').title).toContain('Shop');
    expect(getRouteMeta('/collection').title).toContain('Collection');
  });

  test('marks private routes as noindex', () => {
    expect(getRouteMeta('/cart').noIndex).toBe(true);
    expect(getRouteMeta('/checkout').noIndex).toBe(true);
    expect(getRouteMeta('/orders').noIndex).toBe(true);
  });

  test('returns product route metadata', () => {
    expect(getRouteMeta('/product/1').title).toContain('Product');
  });
});

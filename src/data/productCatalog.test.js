import {
  getAllProducts,
  getProductById,
  searchProducts,
} from './productCatalog';

describe('productCatalog', () => {
  test('returns unique products across catalogs', () => {
    const products = getAllProducts();
    const ids = products.map((product) => product.id);

    expect(products.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
  });

  test('finds a product by id', () => {
    expect(getProductById(1)?.name).toBe('Trendy Slick Pro');
  });

  test('searches products by name and category', () => {
    expect(searchProducts('nova').some((product) => product.name === 'Nova Step')).toBe(
      true
    );
    expect(searchProducts('women').every((product) => product.category === 'women')).toBe(
      true
    );
  });
});

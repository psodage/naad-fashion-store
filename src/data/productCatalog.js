import { bestSellingProducts, popularProducts } from './products';

export function getAllProducts() {
  const seen = new Set();

  return [...popularProducts, ...bestSellingProducts].filter((product) => {
    if (seen.has(product.id)) {
      return false;
    }

    seen.add(product.id);
    return true;
  });
}

export function enrichProduct(product) {
  if (!product) {
    return null;
  }

  return {
    ...product,
    description:
      product.description ??
      `Experience all-day comfort with ${product.name}. Built for modern lifestyles with premium materials and a versatile design.`,
  };
}

export function getProductById(id) {
  const product = getAllProducts().find((item) => item.id === Number(id));
  return enrichProduct(product);
}

export function searchProducts(query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return getAllProducts().map(enrichProduct);
  }

  return getAllProducts()
    .filter(
      (product) =>
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.category?.toLowerCase().includes(normalizedQuery)
    )
    .map(enrichProduct);
}

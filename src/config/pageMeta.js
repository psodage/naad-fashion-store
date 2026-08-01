const DEFAULT_META = {
  title: 'Slick — Find Your Sole Mate',
  description:
    'Shop premium footwear at Slick. Discover trending sneakers, best-selling styles, and find your sole mate with comfort and confidence.',
};

const ROUTE_META = {
  '/': DEFAULT_META,
  '/shop': {
    title: 'Shop Trending Footwear | Slick',
    description: 'Browse our most popular shoes and add your favorites to the cart.',
  },
  '/collection': {
    title: 'Best Selling Collection | Slick',
    description: 'Explore best-selling shoes for men, women, and kids at Slick.',
  },
  '/cart': {
    title: 'Your Cart | Slick',
    description: 'Review items in your Slick shopping cart.',
    noIndex: true,
  },
  '/checkout': {
    title: 'Checkout | Slick',
    description: 'Complete your Slick order with secure guest checkout.',
    noIndex: true,
  },
  '/orders': {
    title: 'Your Orders | Slick',
    description: 'View your guest order history on Slick.',
    noIndex: true,
  },
  '/search': {
    title: 'Search Products | Slick',
    description: 'Search Slick footwear by name or category.',
  },
};

export function getRouteMeta(pathname) {
  if (ROUTE_META[pathname]) {
    return ROUTE_META[pathname];
  }

  if (pathname.startsWith('/product/')) {
    return {
      title: 'Product Details | Slick',
      description: 'View product details and add premium footwear to your cart.',
    };
  }

  if (pathname.startsWith('/order-confirmation/')) {
    return {
      title: 'Order Confirmed | Slick',
      description: 'Your Slick order has been placed successfully.',
      noIndex: true,
    };
  }

  if (pathname === '/404' || pathname.includes('not-found')) {
    return {
      title: 'Page Not Found | Slick',
      description: 'The page you are looking for could not be found.',
      noIndex: true,
    };
  }

  return {
    title: 'Page Not Found | Slick',
    description: DEFAULT_META.description,
    noIndex: true,
  };
}

export { DEFAULT_META };

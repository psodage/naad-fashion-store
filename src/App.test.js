import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { LOGO_ALT } from './components/layout/Logo';

beforeEach(() => {
  localStorage.clear();
  jest.clearAllMocks();
  window.history.pushState({}, 'Home', '/');
});

test('renders navbar and footer', () => {
  render(<App />);
  expect(screen.getAllByAltText(LOGO_ALT).length).toBeGreaterThanOrEqual(1);
  expect(screen.getByText('Subscribe to our Newsletter')).toBeInTheDocument();
});

test('renders hero section', async () => {
  render(<App />);
  expect(await screen.findByText(/Find Your Sole Mate With Us/i)).toBeInTheDocument();
  expect(screen.getByText('Shop Now')).toBeInTheDocument();
  expect(screen.getAllByText('Trendy Slick Pro').length).toBeGreaterThanOrEqual(1);
});

test('renders popular products section', async () => {
  render(<App />);
  expect(await screen.findByText('Most Popular Products')).toBeInTheDocument();
  expect(screen.getByText('Our trending shoes')).toBeInTheDocument();
  expect(screen.getAllByText('Explore').length).toBeGreaterThanOrEqual(1);

  expect(await screen.findByLabelText('Previous products')).toBeInTheDocument();
  expect(screen.getByLabelText('Next products')).toBeInTheDocument();
});

test('renders promo banner section', async () => {
  render(<App />);
  expect(await screen.findByText(/Are you ready to lead the way/i)).toBeInTheDocument();
  expect(screen.getByLabelText('Select Gray color')).toBeInTheDocument();
  expect(screen.getByLabelText('Select White color')).toBeInTheDocument();
  expect(screen.getByLabelText('Select Pink color')).toBeInTheDocument();
});

test('renders best selling section with category filters', async () => {
  render(<App />);

  expect(await screen.findByText(/Best Selling/i)).toBeInTheDocument();
  expect(screen.getByRole('tab', { name: 'Men' })).toHaveAttribute('aria-selected', 'true');
  expect(await screen.findByText('Classic Runner')).toBeInTheDocument();

  await userEvent.click(screen.getByRole('tab', { name: 'Women' }));

  expect(screen.getByRole('tab', { name: 'Women' })).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByText('Nova Step')).toBeInTheDocument();
  expect(screen.queryByText('Classic Runner')).not.toBeInTheDocument();
});

test('renders testimonials section', async () => {
  render(<App />);

  expect(await screen.findByText(/Client Testimonial/i)).toBeInTheDocument();
  expect(await screen.findByText('Sarah Johnson')).toBeInTheDocument();
  expect(screen.getByText('Michael Chen')).toBeInTheDocument();
  expect(screen.getAllByLabelText('5 out of 5 stars')).toHaveLength(2);
});

test('mobile menu opens and closes', async () => {
  render(<App />);

  expect(screen.getByLabelText('Open menu')).toBeInTheDocument();

  await userEvent.click(screen.getByLabelText('Open menu'));

  expect(screen.getByLabelText('Close menu')).toBeInTheDocument();

  const mobileNav = document.getElementById('mobile-nav');
  expect(within(mobileNav).getByRole('link', { name: 'Customer' })).toBeInTheDocument();

  await userEvent.click(within(mobileNav).getByRole('link', { name: 'Customer' }));

  expect(screen.getByLabelText('Open menu')).toBeInTheDocument();
});

test('skip to main content link is available', () => {
  render(<App />);

  expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute(
    'href',
    '#main-content'
  );
});

test('adds products to cart and persists count', async () => {
  render(<App />);

  expect(screen.getByLabelText('Shopping cart, empty')).toBeInTheDocument();

  const addButtons = await screen.findAllByLabelText(/Add .* to cart/);
  await userEvent.click(addButtons[0]);
  await userEvent.click(addButtons[0]);

  expect(screen.getByLabelText('Shopping cart, 2 items')).toBeInTheDocument();
});

test('navigates to shop and cart pages', async () => {
  render(<App />);

  await userEvent.click(screen.getAllByRole('link', { name: 'Shop' })[0]);
  expect(await screen.findByRole('heading', { name: 'Trending Footwear' })).toBeInTheDocument();

  const addButtons = await screen.findAllByLabelText(/Add .* to cart/);
  await userEvent.click(addButtons[0]);
  await userEvent.click(screen.getByLabelText('Shopping cart, 1 items'));

  expect(await screen.findByRole('heading', { name: 'Your Cart' })).toBeInTheDocument();
  expect(screen.getByText('Trendy Slick Pro')).toBeInTheDocument();
});

test('scrolls to customer section from navigation', async () => {
  render(<App />);

  await userEvent.click(screen.getAllByRole('link', { name: 'Customer' })[0]);

  await waitFor(() => {
    expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalled();
  });
});

test('shows toast when adding to cart', async () => {
  render(<App />);

  const addButtons = await screen.findAllByLabelText(/Add .* to cart/);
  await userEvent.click(addButtons[0]);

  expect(await screen.findByText(/added to cart/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'View cart' })).toBeInTheDocument();
});

test('navigates to product detail page', async () => {
  render(<App />);

  const productLinks = await screen.findAllByRole('link', { name: 'Trendy Slick Pro' });
  await userEvent.click(productLinks[0]);

  expect(await screen.findByRole('heading', { name: 'Trendy Slick Pro' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Add to Cart' })).toBeInTheDocument();
});

test('searches products from search page', async () => {
  render(<App />);

  await userEvent.click(screen.getByLabelText('Search products'));
  const searchInput = screen.getByPlaceholderText('Search products...');
  await userEvent.type(searchInput, 'Nova');
  await userEvent.click(screen.getByLabelText('Close search'));

  await userEvent.click(screen.getByLabelText('Search products'));
  await userEvent.type(screen.getByPlaceholderText('Search products...'), 'Nova{enter}');

  expect(await screen.findByRole('heading', { name: 'Search' })).toBeInTheDocument();
  expect(screen.getByText('Nova Step')).toBeInTheDocument();
});

test('renders 404 page for unknown routes', async () => {
  window.history.pushState({}, 'Missing', '/does-not-exist');
  render(<App />);

  expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
});

test('completes checkout flow', async () => {
  render(<App />);

  const addButtons = await screen.findAllByLabelText(/Add .* to cart/);
  await userEvent.click(addButtons[0]);
  await userEvent.click(screen.getByLabelText('Shopping cart, 1 items'));
  await userEvent.click(await screen.findByRole('link', { name: 'Proceed to Checkout' }));

  expect(await screen.findByRole('heading', { name: 'Checkout' })).toBeInTheDocument();

  await userEvent.type(screen.getByLabelText('Full name'), 'Jane Doe');
  await userEvent.type(screen.getByLabelText('Email'), 'jane@example.com');
  await userEvent.type(screen.getByLabelText('Phone'), '9876543210');
  await userEvent.type(screen.getByLabelText('Address'), '123 Fashion Street');
  await userEvent.type(screen.getByLabelText('City'), 'Mumbai');
  await userEvent.type(screen.getByLabelText('State'), 'Maharashtra');
  await userEvent.type(screen.getByLabelText('Pincode'), '400001');
  await userEvent.click(screen.getByRole('button', { name: 'Place Order' }));

  expect(await screen.findByRole('heading', { name: 'Order Confirmed!' })).toBeInTheDocument();
  expect(screen.getByLabelText('Shopping cart, empty')).toBeInTheDocument();
});

test('shows order history page', async () => {
  render(<App />);

  const addButtons = await screen.findAllByLabelText(/Add .* to cart/);
  await userEvent.click(addButtons[0]);
  await userEvent.click(screen.getByLabelText('Shopping cart, 1 items'));
  await userEvent.click(screen.getByRole('link', { name: 'Proceed to Checkout' }));

  await userEvent.type(screen.getByLabelText('Full name'), 'Jane Doe');
  await userEvent.type(screen.getByLabelText('Email'), 'jane@example.com');
  await userEvent.type(screen.getByLabelText('Phone'), '9876543210');
  await userEvent.type(screen.getByLabelText('Address'), '123 Fashion Street');
  await userEvent.type(screen.getByLabelText('City'), 'Mumbai');
  await userEvent.type(screen.getByLabelText('State'), 'Maharashtra');
  await userEvent.type(screen.getByLabelText('Pincode'), '400001');
  await userEvent.click(screen.getByRole('button', { name: 'Place Order' }));

  await screen.findByRole('heading', { name: 'Order Confirmed!' });
  await userEvent.click(screen.getByRole('link', { name: 'View Orders' }));

  expect(await screen.findByRole('heading', { name: 'Your Orders' })).toBeInTheDocument();
  expect(screen.getByText(/SLK-/)).toBeInTheDocument();
});

test('updates document title for shop page', async () => {
  render(<App />);

  await userEvent.click(screen.getAllByRole('link', { name: 'Shop' })[0]);

  expect(await screen.findByRole('heading', { name: 'Trending Footwear' })).toBeInTheDocument();
  expect(document.title).toContain('Shop');
});

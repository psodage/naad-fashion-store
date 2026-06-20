import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

beforeEach(() => {
  localStorage.clear();
});

test('renders navbar and footer', () => {
  render(<App />);
  expect(screen.getAllByText('Slick').length).toBeGreaterThanOrEqual(1);
  expect(screen.getByText('Subscribe to our Newsletter')).toBeInTheDocument();
});

test('renders hero section', () => {
  render(<App />);
  expect(screen.getByText(/Find Your Sole Mate With Us/i)).toBeInTheDocument();
  expect(screen.getByText('Shop Now')).toBeInTheDocument();
  expect(screen.getAllByText('Trendy Slick Pro').length).toBeGreaterThanOrEqual(1);
});

test('renders popular products section', () => {
  render(<App />);
  expect(screen.getByText('Most Popular Products')).toBeInTheDocument();
  expect(screen.getByText('Our trending shoes')).toBeInTheDocument();
  expect(screen.getAllByText('Explore').length).toBeGreaterThanOrEqual(1);
  expect(screen.getByLabelText('Previous products')).toBeInTheDocument();
  expect(screen.getByLabelText('Next products')).toBeInTheDocument();
});

test('renders promo banner section', () => {
  render(<App />);
  expect(screen.getByText(/Are you ready to lead the way/i)).toBeInTheDocument();
  expect(screen.getByLabelText('Select Gray color')).toBeInTheDocument();
  expect(screen.getByLabelText('Select White color')).toBeInTheDocument();
  expect(screen.getByLabelText('Select Pink color')).toBeInTheDocument();
});

test('renders best selling section with category filters', async () => {
  render(<App />);

  expect(screen.getByText(/Best Selling/i)).toBeInTheDocument();
  expect(screen.getByRole('tab', { name: 'Men' })).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByText('Classic Runner')).toBeInTheDocument();

  await userEvent.click(screen.getByRole('tab', { name: 'Women' }));

  expect(screen.getByRole('tab', { name: 'Women' })).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByText('Nova Step')).toBeInTheDocument();
  expect(screen.queryByText('Classic Runner')).not.toBeInTheDocument();
});

test('renders testimonials section', () => {
  render(<App />);

  expect(screen.getByText(/Client Testimonial/i)).toBeInTheDocument();
  expect(screen.getByText('Sarah Johnson')).toBeInTheDocument();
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

  await userEvent.click(screen.getAllByLabelText(/Add .* to cart/)[0]);
  await userEvent.click(screen.getAllByLabelText(/Add .* to cart/)[0]);

  expect(screen.getByLabelText('Shopping cart, 2 items')).toBeInTheDocument();
});

test('navigates to shop and cart pages', async () => {
  render(<App />);

  await userEvent.click(screen.getAllByRole('link', { name: 'Shop' })[0]);
  expect(screen.getByRole('heading', { name: 'Trending Footwear' })).toBeInTheDocument();

  await userEvent.click(screen.getAllByLabelText(/Add .* to cart/)[0]);
  await userEvent.click(screen.getByLabelText('Shopping cart, 1 items'));

  expect(screen.getByRole('heading', { name: 'Your Cart' })).toBeInTheDocument();
  expect(screen.getByText('Trendy Slick Pro')).toBeInTheDocument();
});

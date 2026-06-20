import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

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

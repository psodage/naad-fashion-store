import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import Container from './Container';
import Logo from './Logo';
import IconButton from '../ui/IconButton';
import SearchBar from './SearchBar';
import { useCart } from '../../context/CartContext';
import { navLinks } from '../../data/navLinks';

function navLinkClassName({ isActive }) {
  return `text-sm font-medium transition-colors ${
    isActive ? 'text-black' : 'text-gray-700 hover:text-black'
  }`;
}

function mobileNavLinkClassName({ isActive }) {
  return `block py-3 text-base font-medium transition-colors ${
    isActive ? 'text-black' : 'text-gray-800 hover:text-black'
  }`;
}

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    document.body.style.overflow = isMenuOpen || isSearchOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen, isSearchOpen]);

  const closeMenu = () => setIsMenuOpen(false);
  const closeSearch = () => setIsSearchOpen(false);

  const cartLabel =
    totalItems > 0
      ? `Shopping cart, ${totalItems} items`
      : 'Shopping cart, empty';

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm">
      <Container>
        <nav className="flex h-16 items-center justify-between md:h-20">
          <Logo />

          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.label}>
                <NavLink to={link.to} className={navLinkClassName}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <IconButton
              icon={Search}
              ariaLabel="Search products"
              ariaExpanded={isSearchOpen}
              ariaControls="navbar-search"
              onClick={() => {
                setIsSearchOpen((open) => !open);
                setIsMenuOpen(false);
              }}
            />
            <Link
              to="/cart"
              aria-label={cartLabel}
              className="relative inline-flex rounded-md p-2 text-black transition-colors hover:text-gray-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {totalItems > 0 && (
                <span className="absolute right-0 top-0 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-black px-1 text-[10px] font-bold text-white">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Link>
            <Link
              to="/orders"
              aria-label="View your orders"
              className="hidden rounded-md p-2 text-black transition-colors hover:text-gray-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:inline-flex"
            >
              <User size={20} strokeWidth={1.5} />
            </Link>

            <IconButton
              icon={isMenuOpen ? X : Menu}
              ariaLabel={isMenuOpen ? 'Close menu' : 'Open menu'}
              ariaExpanded={isMenuOpen}
              ariaControls="mobile-nav"
              onClick={() => {
                setIsMenuOpen((open) => !open);
                setIsSearchOpen(false);
              }}
              className="inline-flex md:hidden"
            />
          </div>
        </nav>
      </Container>

      <SearchBar isOpen={isSearchOpen} onClose={closeSearch} />

      {isMenuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-gray-100 bg-white md:hidden"
        >
          <Container>
            <ul className="flex flex-col py-4">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <NavLink
                    to={link.to}
                    onClick={closeMenu}
                    className={mobileNavLinkClassName}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li className="border-t border-gray-100 pt-3 sm:hidden">
                <Link
                  to="/orders"
                  onClick={closeMenu}
                  className="block py-3 text-base font-medium text-gray-800 transition-colors hover:text-black"
                >
                  Orders
                </Link>
              </li>
              <li className="border-t border-gray-100 pt-3 sm:hidden">
                <Link
                  to="/cart"
                  onClick={closeMenu}
                  className="block py-3 text-base font-medium text-gray-800 transition-colors hover:text-black"
                >
                  Cart {totalItems > 0 ? `(${totalItems})` : ''}
                </Link>
              </li>
            </ul>
          </Container>
        </div>
      )}
    </header>
  );
}

export default Navbar;

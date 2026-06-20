import { Search, ShoppingBag, User } from 'lucide-react';
import Container from './Container';
import IconButton from '../ui/IconButton';
import { navLinks } from '../../data/navLinks';

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm">
      <Container>
        <nav className="flex h-16 items-center justify-between md:h-20">
          <a href="/" className="text-xl font-bold tracking-tight md:text-2xl">
            Slick
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-gray-700 transition-colors hover:text-black"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <IconButton icon={Search} ariaLabel="Search" />
            <IconButton icon={ShoppingBag} ariaLabel="Shopping cart" />
            <IconButton icon={User} ariaLabel="User account" />
          </div>
        </nav>
      </Container>
    </header>
  );
}

export default Navbar;

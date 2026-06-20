import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import Container from './Container';
import IconButton from '../ui/IconButton';

function SearchBar({ isOpen, onClose }) {
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const query = formData.get('q')?.toString().trim() ?? '';
    onClose();
    navigate(query ? `/search?q=${encodeURIComponent(query)}` : '/search');
  };

  return (
    <div id="navbar-search" className="border-t border-gray-100 bg-white">
      <Container className="py-4">
        <form onSubmit={handleSubmit} className="flex items-center gap-3">
          <Search size={18} className="shrink-0 text-gray-500" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            name="q"
            placeholder="Search products..."
            aria-label="Search products"
            className="flex-1 border-0 bg-transparent text-sm focus:outline-none"
          />
          <IconButton icon={X} ariaLabel="Close search" onClick={onClose} />
        </form>
      </Container>
    </div>
  );
}

export default SearchBar;

import { Plus } from 'lucide-react';

function AddToCartButton({ onClick, className = '', ariaLabel = 'Add to cart' }) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-gray-800 ${className}`}
    >
      <Plus size={16} strokeWidth={2.5} />
    </button>
  );
}

export default AddToCartButton;

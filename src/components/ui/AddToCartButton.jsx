import { Plus } from 'lucide-react';

function AddToCartButton({ onClick, className = '', ariaLabel = 'Add to cart' }) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-white transition-all hover:scale-105 hover:bg-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${className}`}
    >
      <Plus size={16} strokeWidth={2.5} />
    </button>
  );
}

export default AddToCartButton;

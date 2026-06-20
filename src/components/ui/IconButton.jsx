function IconButton({ icon: Icon, ariaLabel, className = '', disabled, ...props }) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      disabled={disabled}
      className={`inline-flex items-center justify-center p-2 text-black transition-colors hover:text-gray-600 disabled:pointer-events-none ${className}`}
      {...props}
    >
      <Icon size={20} strokeWidth={1.5} />
    </button>
  );
}

export default IconButton;

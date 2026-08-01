function IconButton({
  icon: Icon,
  ariaLabel,
  className = '',
  disabled,
  ariaExpanded,
  ariaControls,
  ...props
}) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
      disabled={disabled}
      className={`inline-flex items-center justify-center rounded-md p-2 text-black transition-colors hover:text-gray-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black disabled:pointer-events-none ${className}`}
      {...props}
    >
      <Icon size={20} strokeWidth={1.5} />
    </button>
  );
}

export default IconButton;

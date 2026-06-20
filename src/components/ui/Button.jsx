const variants = {
  primary: 'bg-black text-white hover:bg-gray-800 shadow-md',
  secondary: 'bg-white text-black border border-black hover:bg-gray-50',
  outline: 'bg-transparent text-white border border-white hover:bg-white/10',
};

function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center px-8 py-3 text-sm font-medium transition-colors ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;

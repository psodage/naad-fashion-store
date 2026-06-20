function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-block bg-black px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-white ${className}`}
    >
      {children}
    </span>
  );
}

export default Badge;

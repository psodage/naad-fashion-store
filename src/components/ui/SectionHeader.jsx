function SectionHeader({ eyebrow, title, description, children, className = '' }) {
  return (
    <div className={`space-y-4 ${className}`}>
      {eyebrow && (
        <p className="text-xs font-medium uppercase tracking-widest text-gray-500">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      {description && (
        <p className="max-w-sm text-sm leading-relaxed text-gray-600 md:text-base">
          {description}
        </p>
      )}
      {children}
    </div>
  );
}

export default SectionHeader;

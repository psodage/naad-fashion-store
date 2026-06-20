function SectionTitle({ title, className = '' }) {
  return (
    <h2 className={`text-center text-2xl font-bold tracking-tight md:text-3xl ${className}`}>
      &mdash; {title} &mdash;
    </h2>
  );
}

export default SectionTitle;

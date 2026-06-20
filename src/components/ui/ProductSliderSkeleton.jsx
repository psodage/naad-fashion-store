function ProductSliderSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex gap-4 overflow-hidden md:gap-6"
    >
      {Array.from({ length: 4 }, (_, index) => (
        <div
          key={index}
          className="w-[180px] shrink-0 animate-pulse sm:w-[200px] md:w-[220px]"
        >
          <div className="mb-4 aspect-square bg-brand-gray-100" />
          <div className="mb-2 h-4 w-3/4 rounded bg-brand-gray-100" />
          <div className="h-4 w-1/2 rounded bg-brand-gray-100" />
        </div>
      ))}
    </div>
  );
}

export default ProductSliderSkeleton;

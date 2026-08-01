function ProductGridSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="animate-pulse border border-gray-100 p-4">
          <div className="mb-4 aspect-square bg-brand-gray-100" />
          <div className="mb-2 h-4 w-3/4 rounded bg-brand-gray-100" />
          <div className="h-4 w-1/2 rounded bg-brand-gray-100" />
        </div>
      ))}
    </div>
  );
}

export default ProductGridSkeleton;

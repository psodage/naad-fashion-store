function PageLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div
        className="h-8 w-8 animate-spin rounded-full border-2 border-black border-t-transparent"
        aria-hidden="true"
      />
      <span className="sr-only">Loading page</span>
    </div>
  );
}

export default PageLoader;

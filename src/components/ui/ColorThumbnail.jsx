function getAssetPath(path) {
  if (!path) return '';
  if (path.startsWith('http') || path.startsWith(`${process.env.PUBLIC_URL}`)) {
    return path;
  }
  return `${process.env.PUBLIC_URL}${path}`;
}

function ColorThumbnail({ variant, isActive, onClick }) {
  return (
    <button
      type="button"
      aria-label={`Select ${variant.label} color`}
      aria-pressed={isActive}
      onClick={onClick}
      className={`h-16 w-16 overflow-hidden border-2 bg-white transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black md:h-20 md:w-20 ${
        isActive
          ? 'border-black shadow-md'
          : 'border-white/60 hover:border-white'
      }`}
    >
      <img
        src={getAssetPath(variant.image)}
        alt=""
        className="h-full w-full object-contain p-1"
      />
    </button>
  );
}

export default ColorThumbnail;

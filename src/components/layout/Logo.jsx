import { Link } from 'react-router-dom';

export const LOGO_ALT = 'Naad The Fashion Store';

function Logo({ className = '', imageClassName = 'h-11 w-auto md:h-12' }) {
  return (
    <Link to="/" className={`inline-flex shrink-0 ${className}`}>
      <img
        src="/images/naad-logo.png"
        alt={LOGO_ALT}
        className={imageClassName}
      />
    </Link>
  );
}

export default Logo;

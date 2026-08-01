import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function scrollToTop() {
  try {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  } catch {
    // JSDOM does not implement scrollTo in some environments.
  }
}

function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));

      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    scrollToTop();
  }, [pathname, hash]);

  return null;
}

export default ScrollToHash;

import { useEffect } from 'react';

function upsertMetaTag(attribute, key, content) {
  if (!content) {
    return;
  }

  let element = document.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

function usePageMeta({ title, description, noIndex = false }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    upsertMetaTag('name', 'description', description);
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag(
      'name',
      'robots',
      noIndex ? 'noindex, nofollow' : 'index, follow'
    );

    return () => {
      document.title = previousTitle;
    };
  }, [title, description, noIndex]);
}

export default usePageMeta;

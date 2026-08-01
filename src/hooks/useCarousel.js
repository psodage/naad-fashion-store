import { useCallback, useEffect, useRef, useState } from 'react';

function useCarousel(gap = 16) {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const element = scrollRef.current;
    if (!element) return;

    setCanScrollLeft(element.scrollLeft > 0);
    setCanScrollRight(
      element.scrollLeft + element.clientWidth < element.scrollWidth - 1
    );
  }, []);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return undefined;

    updateScrollState();

    element.addEventListener('scroll', updateScrollState);
    window.addEventListener('resize', updateScrollState);

    let observer;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateScrollState);
      observer.observe(element);
    }

    return () => {
      element.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
      observer?.disconnect();
    };
  }, [updateScrollState]);

  const scroll = useCallback(
    (direction) => {
      const element = scrollRef.current;
      if (!element) return;

      const firstCard = element.firstElementChild;
      const cardWidth = firstCard?.getBoundingClientRect().width || 220;

      element.scrollBy({
        left: direction * (cardWidth + gap),
        behavior: 'smooth',
      });
    },
    [gap]
  );

  return {
    scrollRef,
    scrollLeft: () => scroll(-1),
    scrollRight: () => scroll(1),
    canScrollLeft,
    canScrollRight,
  };
}

export default useCarousel;

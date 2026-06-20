import { useMemo, useState } from 'react';

export const categoryTabs = [
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
  { id: 'boy', label: 'Boy' },
  { id: 'child', label: 'Child' },
];

function useProductFilter(products, defaultCategory = 'men') {
  const [activeCategory, setActiveCategory] = useState(defaultCategory);

  const filteredProducts = useMemo(
    () => products.filter((product) => product.category === activeCategory),
    [products, activeCategory]
  );

  return {
    activeCategory,
    setActiveCategory,
    filteredProducts,
    tabs: categoryTabs,
  };
}

export default useProductFilter;

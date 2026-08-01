function FilterTabs({ tabs, activeTab, onChange, className = '' }) {
  const handleKeyDown = (event, index) => {
    let nextIndex = index;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      event.preventDefault();
      nextIndex = 0;
    } else if (event.key === 'End') {
      event.preventDefault();
      nextIndex = tabs.length - 1;
    } else {
      return;
    }

    onChange(tabs[nextIndex].id);
  };

  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-3 ${className}`}
      role="tablist"
      aria-label="Product categories"
    >
      {tabs.map((tab, index) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={`min-w-[88px] px-6 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
              isActive
                ? 'bg-black text-white'
                : 'border border-black bg-transparent text-black hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export default FilterTabs;

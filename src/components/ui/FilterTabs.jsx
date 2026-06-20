function FilterTabs({ tabs, activeTab, onChange, className = '' }) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center gap-3 ${className}`}
      role="tablist"
      aria-label="Product categories"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`min-w-[88px] px-6 py-2 text-sm font-medium transition-colors ${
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

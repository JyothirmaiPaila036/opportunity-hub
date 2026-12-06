export function CategoryFilter({
  categories,
  categoryCounts,
  selectedCategory,
  onCategoryChange,
}) {
  return (
    <fieldset className="category-filter">
      <legend className="field-label">Filter by category</legend>
      <div className="category-filter__list">
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          const count = categoryCounts?.[category];

          return (
            <button
              key={category}
              type="button"
              className={`filter-chip ${isActive ? 'is-active' : ''}`}
              aria-pressed={isActive}
              onClick={() => onCategoryChange(category)}
            >
              <span>{category}</span>
              {typeof count === 'number' && (
                <span className="filter-chip__count" aria-hidden="true">
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

// components/Filters.js
import React from 'react';
import './Filters.css';

const Filters = ({ filters, updateFilters, products }) => {
  // Extract unique values for filter options
  const categories = [...new Set(products.map(p => p.category))];
  const brands = [...new Set(products.map(p => p.brand))];
  const allColors = products.flatMap(p => p.colors);
  const colors = [...new Set(allColors)];
  const allSizes = products.flatMap(p => p.sizes);
  const sizes = [...new Set(allSizes)];

  const handleCategoryChange = (category) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
    
    updateFilters({
      ...filters,
      categories: newCategories
    });
  };

  const handlePriceChange = (min, max) => {
    updateFilters({
      ...filters,
      priceRange: [min, max]
    });
  };

  const handleColorChange = (color) => {
    const newColors = filters.colors.includes(color)
      ? filters.colors.filter(c => c !== color)
      : [...filters.colors, color];
    
    updateFilters({
      ...filters,
      colors: newColors
    });
  };

  const handleSizeChange = (size) => {
    const newSizes = filters.sizes.includes(size)
      ? filters.sizes.filter(s => s !== size)
      : [...filters.sizes, size];
    
    updateFilters({
      ...filters,
      sizes: newSizes
    });
  };

  const handleBrandChange = (brand) => {
    const newBrands = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand];
    
    updateFilters({
      ...filters,
      brands: newBrands
    });
  };

  const clearAllFilters = () => {
    updateFilters({
      categories: [],
      priceRange: [0, 1000],
      colors: [],
      sizes: [],
      brands: []
    });
  };

  return (
    <aside className="filters-sidebar">
      <div className="filters-header">
        <h2>Filters</h2>
        <button className="clear-filters" onClick={clearAllFilters}>
          Clear All
        </button>
      </div>

      {/* Categories Filter */}
      <div className="filter-group">
        <h3>Categories</h3>
        <div className="filter-options">
          {categories.map(category => (
            <label key={category} className="filter-option">
              <input
                type="checkbox"
                checked={filters.categories.includes(category)}
                onChange={() => handleCategoryChange(category)}
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div className="filter-group">
        <h3>Price</h3>
        <div className="price-range">
          <input
            type="range"
            min="0"
            max="1000"
            value={filters.priceRange[1]}
            onChange={(e) => handlePriceChange(filters.priceRange[0], parseInt(e.target.value))}
            className="price-slider"
          />
          <div className="price-values">
            <span>${filters.priceRange[0]}</span>
            <span>${filters.priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Colors Filter */}
      <div className="filter-group">
        <h3>Colors</h3>
        <div className="filter-options">
          {colors.map(color => (
            <label key={color} className="filter-option">
              <input
                type="checkbox"
                checked={filters.colors.includes(color)}
                onChange={() => handleColorChange(color)}
              />
              <span>{color}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Sizes Filter */}
      <div className="filter-group">
        <h3>Sizes</h3>
        <div className="size-options">
          {sizes.map(size => (
            <button
              key={size}
              className={`size-option ${filters.sizes.includes(size) ? 'active' : ''}`}
              onClick={() => handleSizeChange(size)}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Brands Filter */}
      <div className="filter-group">
        <h3>Brands</h3>
        <div className="filter-options">
          {brands.map(brand => (
            <label key={brand} className="filter-option">
              <input
                type="checkbox"
                checked={filters.brands.includes(brand)}
                onChange={() => handleBrandChange(brand)}
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Filters;
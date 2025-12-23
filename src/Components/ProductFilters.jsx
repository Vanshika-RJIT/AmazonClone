import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FilterListIcon from '@mui/icons-material/FilterList';
import SortIcon from '@mui/icons-material/Sort';
import CloseIcon from '@mui/icons-material/Close';
import StarIcon from '@mui/icons-material/Star';

const ProductFilters = ({ products, onFilterChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedRatings, setSelectedRatings] = useState([]);
  const [sortBy, setSortBy] = useState('featured');
  const [showDiscount, setShowDiscount] = useState(false);

  // Get unique categories
  const categories = [...new Set(products?.map(p => p.category))].filter(Boolean);
  
  // Get price range from products
  const prices = products?.map(p => p.price).filter(Boolean) || [];
  const minPrice = Math.min(...prices, 0);
  const maxPrice = Math.max(...prices, 100000);

  const applyFilters = () => {
    let filtered = [...(products || [])];

    // Filter by price range
    filtered = filtered.filter(p => 
      p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Filter by categories
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(p => selectedCategories.includes(p.category));
    }

    // Filter by ratings
    if (selectedRatings.length > 0) {
      filtered = filtered.filter(p => 
        selectedRatings.some(rating => p.rating >= rating && p.rating < rating + 1)
      );
    }

    // Filter by discount
    if (showDiscount) {
      filtered = filtered.filter(p => p.discountPercentage > 0);
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'discount':
        filtered.sort((a, b) => b.discountPercentage - a.discountPercentage);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // featured - no sorting
        break;
    }

    onFilterChange(filtered);
  };

  const handleCategoryToggle = (category) => {
    setSelectedCategories(prev => 
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleRatingToggle = (rating) => {
    setSelectedRatings(prev =>
      prev.includes(rating)
        ? prev.filter(r => r !== rating)
        : [...prev, rating]
    );
  };

  const resetFilters = () => {
    setPriceRange([minPrice, maxPrice]);
    setSelectedCategories([]);
    setSelectedRatings([]);
    setSortBy('featured');
    setShowDiscount(false);
    onFilterChange(products);
  };

  const activeFiltersCount = 
    selectedCategories.length + 
    selectedRatings.length + 
    (showDiscount ? 1 : 0) +
    (priceRange[0] !== minPrice || priceRange[1] !== maxPrice ? 1 : 0);

  return (
    <>
      <div className="filters-toolbar">
        <motion.button
          className="filter-toggle-btn"
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FilterListIcon />
          Filters
          {activeFiltersCount > 0 && (
            <motion.span
              className="filter-badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring' }}
            >
              {activeFiltersCount}
            </motion.span>
          )}
        </motion.button>

        <div className="sort-controls">
          <SortIcon />
          <select value={sortBy} onChange={(e) => {
            setSortBy(e.target.value);
            setTimeout(applyFilters, 0);
          }}>
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
            <option value="discount">Discount: High to Low</option>
            <option value="name">Name: A-Z</option>
          </select>
        </div>

        {activeFiltersCount > 0 && (
          <motion.button
            className="reset-filters-btn"
            onClick={resetFilters}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Clear All Filters
          </motion.button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="filters-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="filters-content">
              {/* Price Range */}
              <motion.div
                className="filter-section"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h4>Price Range</h4>
                <div className="price-inputs">
                  <input
                    type="number"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                    placeholder="Min"
                  />
                  <span>to</span>
                  <input
                    type="number"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    placeholder="Max"
                  />
                </div>
                <input
                  type="range"
                  min={minPrice}
                  max={maxPrice}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="price-slider"
                />
              </motion.div>

              {/* Categories */}
              {categories.length > 0 && (
                <motion.div
                  className="filter-section"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h4>Categories</h4>
                  <div className="filter-options">
                    {categories.map((category, index) => (
                      <motion.label
                        key={category}
                        className="filter-option"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + index * 0.05 }}
                        whileHover={{ x: 5 }}
                      >
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category)}
                          onChange={() => handleCategoryToggle(category)}
                        />
                        <span>{category}</span>
                      </motion.label>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Ratings */}
              <motion.div
                className="filter-section"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h4>Customer Ratings</h4>
                <div className="filter-options">
                  {[4, 3, 2, 1].map((rating, index) => (
                    <motion.label
                      key={rating}
                      className="filter-option rating-option"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                      whileHover={{ x: 5 }}
                    >
                      <input
                        type="checkbox"
                        checked={selectedRatings.includes(rating)}
                        onChange={() => handleRatingToggle(rating)}
                      />
                      <span className="rating-stars">
                        {[...Array(rating)].map((_, i) => (
                          <StarIcon key={i} />
                        ))}
                        <span className="rating-text">& Up</span>
                      </span>
                    </motion.label>
                  ))}
                </div>
              </motion.div>

              {/* Discount */}
              <motion.div
                className="filter-section"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <motion.label
                  className="filter-option"
                  whileHover={{ x: 5 }}
                >
                  <input
                    type="checkbox"
                    checked={showDiscount}
                    onChange={(e) => setShowDiscount(e.target.checked)}
                  />
                  <span>Show only discounted products</span>
                </motion.label>
              </motion.div>

              <motion.button
                className="apply-filters-btn"
                onClick={() => {
                  applyFilters();
                  setIsOpen(false);
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Apply Filters
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .filters-toolbar {
          background: white;
          padding: 16px 20px;
          margin: 15px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          box-shadow: 0 2px 4px rgba(0,0,0,0.08);
        }

        .filter-toggle-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: #232f3e;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          position: relative;
        }

        .filter-badge {
          position: absolute;
          top: -6px;
          right: -6px;
          background: #ff9900;
          color: white;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 700;
        }

        .sort-controls {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-left: auto;
        }

        .sort-controls svg {
          color: #565959;
        }

        .sort-controls select {
          padding: 8px 16px;
          border: 1px solid #d5d9d9;
          border-radius: 8px;
          font-size: 14px;
          background: white;
          cursor: pointer;
        }

        .reset-filters-btn {
          padding: 8px 16px;
          background: #f0f0f0;
          color: #565959;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }

        .filters-panel {
          background: white;
          margin: 0 15px 15px;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        }

        .filters-content {
          padding: 24px;
        }

        .filter-section {
          margin-bottom: 24px;
          padding-bottom: 24px;
          border-bottom: 1px solid #e7e7e7;
        }

        .filter-section:last-of-type {
          border-bottom: none;
          padding-bottom: 0;
        }

        .filter-section h4 {
          font-size: 16px;
          font-weight: 700;
          color: #0f1111;
          margin-bottom: 12px;
        }

        .price-inputs {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }

        .price-inputs input {
          flex: 1;
          padding: 8px 12px;
          border: 1px solid #d5d9d9;
          border-radius: 4px;
          font-size: 14px;
        }

        .price-slider {
          width: 100%;
          height: 6px;
          border-radius: 3px;
          background: #e7e7e7;
          outline: none;
          -webkit-appearance: none;
        }

        .price-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #ff9900;
          cursor: pointer;
        }

        .filter-options {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .filter-option {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .filter-option:hover {
          background: #f7f7f7;
        }

        .filter-option input[type="checkbox"] {
          width: 18px;
          height: 18px;
          cursor: pointer;
        }

        .filter-option span {
          font-size: 14px;
          color: #0f1111;
          text-transform: capitalize;
        }

        .rating-option .rating-stars {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .rating-option svg {
          font-size: 18px;
          color: #ffa41c;
        }

        .rating-text {
          margin-left: 4px;
          color: #007185 !important;
        }

        .apply-filters-btn {
          width: 100%;
          padding: 14px;
          background: #ffd814;
          color: #0f1111;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          margin-top: 16px;
        }

        .apply-filters-btn:hover {
          background: #f7ca00;
        }

        @media (max-width: 768px) {
          .filters-toolbar {
            flex-direction: column;
            align-items: stretch;
          }

          .sort-controls {
            margin-left: 0;
            width: 100%;
          }

          .sort-controls select {
            flex: 1;
          }
        }
      `}</style>
    </>
  );
};

export default ProductFilters;



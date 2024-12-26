import React, { useState } from 'react';
import { FiGrid, FiList } from 'react-icons/fi';

const TopBarFilter = ({ onSortChange, onViewModeChange }) => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  const handleViewChange = (mode) => {
    setViewMode(mode);
    onViewModeChange(mode);
  };

  const handleSortChange = (e) => {
    onSortChange(e.target.value);
  };

  return (
    <div className="flex items-center justify-between py-1 px-2 rounded-md pr-2 dark:text-blue-100">
      {/* View Mode Toggle */}
      <div className="flex space-x-2">
        <button
          className={`p-2 border rounded-md ${
            viewMode === 'grid' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'
          }`}
          onClick={() => handleViewChange('grid')}
        >
          <FiGrid size={18} />
        </button>
        <button
          className={`p-2 border rounded-md ${
            viewMode === 'list' ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'
          }`}
          onClick={() => handleViewChange('list')}
        >
          <FiList size={18} />
        </button>
      </div>

      {/* Sort Dropdown */}
      <div className="flex items-center space-x-2">
        <span className="text-gray-700 dark:text-blue-100">Sort by</span>
        <select
          onChange={handleSortChange}
          className="p-2 border rounded-md bg-white text-gray-700 dark:text-custom-gray-800 focus:outline-none"
        >
          <option value="nameAsc">Name, A to Z</option>
          <option value="nameDesc">Name, Z to A</option>
          <option value="priceAsc">Price, low to high</option>
          <option value="priceDesc">Price, high to low</option>
        </select>
      </div>
    </div>
  );
};

export default TopBarFilter;

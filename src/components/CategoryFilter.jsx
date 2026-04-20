import React from 'react'
import { initialProducts } from '../data/product'
import { Tag } from 'lucide-react'

const availableCategories = [
  "All",
  ...new Set(initialProducts.map(p => p.category))
];

const CategoryFilter = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <div className="mb-6">

      {/* Wrapper */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-3 border-b border-gray-800">

        {/* Icon */}
        <Tag className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 flex-shrink-0 hidden sm:block" />

        {/* Categories */}
        <div className="flex gap-2 sm:gap-3 whitespace-nowrap">

          {availableCategories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold rounded-full transition duration-200 shadow-sm flex-shrink-0 ${
                selectedCategory === category
                  ? 'bg-orange-600 text-white shadow-orange-800/40'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-orange-400 border border-gray-700'
              }`}
            >
              {category}
            </button>
          ))}

        </div>
      </div>

    </div>
  )
}

export default CategoryFilter
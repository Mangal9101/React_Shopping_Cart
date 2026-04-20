import React from 'react'
import { Search } from "lucide-react";

const SearchFilter = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="mb-5">

      <div className="bg-gray-900 p-3 sm:p-4 rounded-xl shadow-md border border-gray-800">

        <div className="flex items-center bg-gray-800 border border-gray-700 rounded-lg overflow-hidden focus-within:ring-2 sm:focus-within:ring-4 focus-within:ring-orange-600/50 transition">

          {/* Icon */}
          <Search className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 ml-3 sm:ml-4 flex-shrink-0" />

          {/* Input */}
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-800 text-white placeholder-gray-500 text-sm sm:text-base outline-none"
          />

        </div>

      </div>

    </div>
  )
}

export default SearchFilter
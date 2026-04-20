import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-gray-900 rounded-xl shadow-md overflow-hidden flex flex-col h-full border border-gray-800 transition hover:shadow-orange-900/40 hover:scale-[1.02]">

      {/* Image */}
      <Link to={`/product/${product.id}`} className="relative overflow-hidden group">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-40 sm:h-48 md:h-52 object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Price Tag */}
        <div className="absolute bottom-0 left-0 bg-orange-600 text-white px-3 sm:px-4 py-1 text-sm sm:text-base font-bold rounded-tr-lg">
          ₹{product.price.toFixed(2)}
        </div>
      </Link>

      {/* Content */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow">

        {/* Title */}
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm sm:text-base font-semibold text-white mb-1 hover:text-orange-400 line-clamp-1">
            {product.name}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-xs sm:text-sm text-gray-400 mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Category */}
        <div className="mb-4">
          <span className="text-xs px-2.5 py-1 bg-gray-800 border border-gray-700 rounded-full text-gray-300">
            {product.category}
          </span>
        </div>

        {/* Button */}
        <button
          onClick={() => addToCart(product)}
          className="mt-auto w-full py-2.5 sm:py-3 bg-orange-600 text-white font-semibold rounded-full hover:bg-orange-700 transition flex items-center justify-center gap-2 text-xs sm:text-sm"
        >
          <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
          Add to Cart
        </button>

      </div>
    </div>
  )
}

export default ProductCard
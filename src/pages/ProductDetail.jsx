import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ChevronLeft, Tag, Zap, ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { initialProducts } from '../data/product'

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const found = initialProducts.find((data) => data.id == id);
    setProduct(found);
  }, [id]);

  if (!product) {
    return <h1 className="text-white text-center mt-10">Loading...</h1>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">

      <div className="bg-gray-900 rounded-2xl shadow-xl p-5 sm:p-7 md:p-10 border border-gray-800">

        {/* Back */}
        <Link to="/" className="flex items-center text-gray-400 hover:text-orange-400 mb-6 text-sm sm:text-base">
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-1" />
          Back to Products
        </Link>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">

          {/* Image */}
          <div className="flex justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-w-xs sm:max-w-sm md:max-w-md h-[250px] sm:h-[300px] md:h-[350px] object-cover rounded-xl border border-gray-800"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col justify-between">

            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3">
                {product.name}
              </h1>

              <p className="text-2xl sm:text-3xl font-bold text-orange-400 mb-4">
                ₹{product.price.toFixed(2)}
              </p>

              {/* Overview */}
              <h2 className="text-lg sm:text-xl font-semibold text-gray-200 mb-2 flex items-center gap-2 border-b border-gray-700 pb-2">
                <Tag className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
                Product Overview
              </h2>

              <p className="text-sm sm:text-base text-gray-400 mb-4 leading-relaxed">
                {product.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 text-gray-300 p-3 sm:p-4 bg-gray-800 rounded-lg border border-gray-700 text-sm sm:text-base">
                <li className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-orange-500" />
                  High-quality materials
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-orange-500" />
                  1-year warranty
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-orange-500" />
                  Fast shipping available
                </li>
              </ul>
            </div>

            {/* Buttons */}
            <div className="mt-6 flex flex-col gap-3">

              <button
                onClick={() => addToCart(product)}
                className="w-full py-2.5 sm:py-3 bg-orange-600 text-white font-semibold rounded-full hover:bg-orange-700 transition flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
                Add to Cart
              </button>

              <Link
                to="/"
                className="w-full py-2.5 sm:py-3 border border-orange-600 text-orange-400 font-semibold rounded-full hover:bg-orange-900/30 transition flex items-center justify-center text-sm sm:text-base"
              >
                Keep Shopping
              </Link>

            </div>

          </div>
        </div>

      </div>
    </div>
  )
}

export default ProductDetail
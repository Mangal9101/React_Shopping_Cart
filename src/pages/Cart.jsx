import React from 'react'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'
import { ChevronLeft, Zap } from 'lucide-react'
import Cartitem from '../components/Cartitem'

const Cart = () => {
  const { cart, cartTotal, cartCount } = useCart();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8">

      {/* Back Button */}
      <div className="mb-6">
        <Link 
          to="/" 
          className="flex items-center text-gray-400 hover:text-orange-400 transition text-sm sm:text-base font-medium"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-1" />
          Back To Store
        </Link>
      </div>

      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-8">
        Shopping Cart ({cartCount} Items)
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT: Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.length > 0 ? (
            cart.map((item) => (
              <Cartitem key={item.id} item={item} />
            ))
          ) : (
            <p className="text-gray-400">Your cart is empty</p>
          )}
        </div>

        {/* RIGHT: Summary */}
        <div className="lg:col-span-1 p-5 sm:p-6 bg-gray-900 rounded-2xl shadow-xl border border-gray-800 sticky top-20 h-fit max-w-sm mx-auto lg:mx-0">

          <h3 className="text-lg sm:text-xl font-bold text-white mb-4 border-b border-gray-700 pb-2">
            Order Summary
          </h3>

          <div className="space-y-3 text-gray-400">

            <div className="flex justify-between text-sm sm:text-base">
              <span>Subtotal</span>
              <span className="text-white font-semibold">
                ₹{cartTotal.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between text-sm sm:text-base">
              <span>Shipping</span>
              <span className="text-green-400">Free</span>
            </div>

            <div className="flex justify-between border-t border-gray-700 pt-3">
              <span className="font-bold text-white">Total</span>
              <span className="text-orange-400 font-bold">
                ₹{cartTotal.toFixed(2)}
              </span>
            </div>

            <Link
              to="/checkout"
              className="mt-6 w-full py-3 sm:py-4 bg-orange-600 text-white font-bold rounded-full hover:bg-orange-700 transition flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
              Proceed Securely
            </Link>

            <p className="text-xs text-gray-500 text-center mt-3">
              All transactions are encrypted and secure ✔
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Cart
import React from 'react'
import { Link } from 'react-router-dom'
import { House, ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-gray-950/95 backdrop-blur-md text-white border-b border-orange-900 shadow-lg">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/">
          <div className="flex items-center gap-2 sm:gap-3 cursor-pointer">

            <House className="w-6 h-6 sm:w-7 sm:h-7 text-orange-400" />

            <h1 className="text-lg sm:text-xl md:text-2xl font-bold tracking-wide uppercase">
              MANGAL <span className="text-orange-400">STORE</span>
            </h1>

          </div>
        </Link>

        {/* Cart */}
        <nav className="flex items-center">

          <Link
            to="/cart"
            className="relative p-2 sm:p-3 bg-orange-500/10 rounded-lg sm:rounded-xl hover:bg-orange-500/20 transition border border-orange-400/40"
          >
            <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400" />

            {cartCount > 0 && (
              <span className="absolute top-0 right-0 flex items-center justify-center min-w-[16px] h-[16px] px-1 text-[10px] font-bold text-white translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                {cartCount}
              </span>
            )}
          </Link>

        </nav>

      </div>
    </header>
  )
}

export default Navbar
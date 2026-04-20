import React from 'react'
import { Link } from 'react-router-dom'
import { House, ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <>
      <header className='sticky z-50 top-0 bg-gray-950/95 backdrop-blur-md text-white shadow-2xl shadow-gray-900/70 border-b border-orange-900'>
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to={'/'}>
            <div className="flex items-center space-x-3 cursor-pointer">
              <House className='w-8 h-8 text-orange-400 drop-shadow-lg' />
              <h1 className='text-3xl font-extrabold tracking-widest uppercase'>MANGAL <span className='text-orange-400'>STORE</span></h1>
            </div>
          </Link>

          <nav className='flex items-center space-x-6'>
            <Link to={'/cart'}
              className='relative p-3 bg-oraange-500/10 rounded-xl hover:bg-orange-500/20 transition duration-200 border border-orange-400/50 shadow-lg cursor-pointer'>
              <ShoppingCart className='w-5 h-5 text-orange-400' />
              {cartCount > 0 && <span className="absolute top-0 right-0 flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                {cartCount}
              </span>}
            </Link>
          </nav>
        </div>
      </header>
    </>
  )
}

export default Navbar

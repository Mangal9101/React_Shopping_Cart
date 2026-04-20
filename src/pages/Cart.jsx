import React from 'react'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'
import { ShoppingCart, ChevronLeft, Zap } from 'lucide-react'
import Cartitem from '../components/Cartitem'

const Cart = () => {
  const { cart, cartTotal, removeFromCart, clearCart, cartCount } = useCart();

  return (
    <>
      <div className="container mx-auto px-4 md:px-8 pt-8 ">

        <div className="flex items-center mb-10">
          <Link to={'/'} className='flex items-center text-gray-400 hover:text-orange-400 transition duration-150 font-semibold text-lg'>
            <ChevronLeft className='w-5 h-5 mr-1' />
            <span>Back To Store</span>
          </Link>
        </div>

        <h2 className='text-3xl font-extrabold text-white mb-10 tracking-tight'>Shopping Cart ( {cartCount} Items )</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className='lg:col-span-2 space-y-4'>
            {cart.map((item) => <Cartitem key={item.id} item={item} />)}
          </div>

          <div className='lg:col-span-1 p-8 bg-gray-900 rounded-2xl shadow-2xl border-1-4 sticky top-20 h-fit border border-gray-800'>

            <h3 className='text-2xl font-bold text-white mb-5 border-b border-gray-700 items-center pb-3 flex space-x-2'>Order Total</h3>

            <div className='space-y-4 text-gray-400'>
              <div className='flex justify-between text-xl '>
                <span>SubTotal :</span>
                <span className='font-semibold text-white'>&#8377;{cartTotal.toFixed(2)}</span>
              </div>

              <div className='flex justify-between text-xl '>
                <span>Shipping (Express) :</span>
                <span className='font-semibold text-green-400'>Free</span>
              </div>

              <div className='flex justify-between pt-6 border-t border-gray-700  '>
                <span className='text-xl font-extrabold text-white '>Estimate Total :</span>
                <span className='text-xl font-extrabold text-orange-400'>&#8377;{cartTotal.toFixed(2)}</span>
              </div>

              <Link to={'/checkout'}
                className=' w-full mt-8 py-4 bg-orange-600 text-white font-bold rounded-full shadow-lg shadow-orange-800/50 cursor-pointer hover:bg-orange-700 transition duration-300 flex items-center justify-center space-x-2 transform hover:ring-4 hover:ring-orange-500/30 uppercase tracking-wider'>
                <Zap className='w-5 h-5 text-white' />
                <span>Proceed Securely</span>
              </Link>

              <p className='text-xs text-gray-500 text-center mt-4'>All transactions are encrypted and secure ✔</p>
            </div>
          </div>


        </div>
      </div>

    </>
  )
}

export default Cart

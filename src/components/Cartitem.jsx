import React from 'react'
import { useCart } from '../context/CartContext'
import { X } from 'lucide-react'

const Cartitem = ({ item }) => {
  const { addToCart, removeFromCart } = useCart();

  const increaseQuantity = () => addToCart(item);
  const decreaseQuantity = () => removeFromCart(item.id);

  return (
    <>
      <div className="flex flex-col md:flex-row items-center justify-between p-4 sm:p-6 mb-4 bg-gray-900 rounded-lg shadow-lg border border-gray-800 transition duration-300 hover:border-orange-600/50">
        <div className='flex items-center space-x-4 w-full sm:w-auto'>
          <img src={item.image} alt={item.name} className='w-24 h-24 object-cover rounded-lg border-2 border-gray-700' />

          <div className='grow'>
            <h3 className='text-lg font-bold text-white line-clamp-1'>{item.name}</h3>
            <p className='text-lg text-orange-400 font-semibold'>&#8377;{item.price.toFixed(2)}</p>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end w-full sm:w-2/5 sm:mt-0 space-x-4 mt-4 md:mt-0">
          <div className='flex items-center border border-gray-700 rounded-full overflow-hidden shadow-lg'>
            <button onClick={decreaseQuantity}
              className='p-2 text-gray-400 bg-gray-800 hover:bg-gray-700 items-center  transition duration-150 w-8 h-8 justify-center'>
              -
            </button>
            <span className='px-4 text-base font-bold text-white bg-gray-800'>{item.quantity}</span>
            <button onClick={increaseQuantity}
              className='p-2 text-gray-400 bg-gray-800 hover:bg-gray-700 items-center  transition duration-150 w-8 h-8 justify-center'>
              +
            </button>
          </div>

          <p className='text-orange-400 font-bold '>&#8377; {(item.price * item.quantity).toFixed(2)} </p>

          <button onClick={()=>removeFromCart(item.id, true)}
            className='p-3 bg-red-800/20 text-red-400 rounded-full hover:bg-red-800/30 transition duration-150 items-center justify-center flex'>
            < X className='w-5 h-5'/>
          </button>
        </div>
      </div>

    </>
  )
}

export default Cartitem

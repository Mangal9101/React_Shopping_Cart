import React from 'react'
import { useCart } from '../context/CartContext'
import { X } from 'lucide-react'

const Cartitem = ({ item }) => {
  const { addToCart, removeFromCart } = useCart();

  const increaseQuantity = () => addToCart(item);
  const decreaseQuantity = () => removeFromCart(item.id);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-5 bg-gray-900 rounded-xl shadow-md border border-gray-800 hover:border-orange-500/50 transition">

      {/* LEFT: Image + Info */}
      <div className="flex items-center gap-3 w-full">
        <img
          src={item.image}
          alt={item.name}
          className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg border border-gray-700"
        />

        <div className="flex-1">
          <h3 className="text-sm sm:text-base font-bold text-white line-clamp-1">
            {item.name}
          </h3>
          <p className="text-sm sm:text-base text-orange-400 font-semibold">
            ₹{item.price.toFixed(2)}
          </p>
        </div>
      </div>

      {/* RIGHT: Controls */}
      <div className="flex items-center justify-between w-full sm:w-auto gap-3">

        {/* Quantity */}
        <div className="flex items-center border border-gray-700 rounded-full overflow-hidden">
          
          <button
            onClick={decreaseQuantity}
            className="w-8 h-8 flex items-center justify-center bg-gray-800 text-gray-300 hover:bg-gray-700"
          >
            −
          </button>

          <span className="px-3 text-white font-semibold text-sm sm:text-base">
            {item.quantity}
          </span>

          <button
            onClick={increaseQuantity}
            className="w-8 h-8 flex items-center justify-center bg-gray-800 text-gray-300 hover:bg-gray-700"
          >
            +
          </button>

        </div>

        {/* Total */}
        <p className="text-orange-400 font-bold text-sm sm:text-base">
          ₹{(item.price * item.quantity).toFixed(2)}
        </p>

        {/* Remove */}
        <button
          onClick={() => removeFromCart(item.id, true)}
          className="p-2 sm:p-3 bg-red-800/20 text-red-400 rounded-full hover:bg-red-800/30 transition flex items-center justify-center"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

      </div>
    </div>
  );
};

export default Cartitem;
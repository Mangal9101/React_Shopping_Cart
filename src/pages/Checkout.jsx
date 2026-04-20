import React, { useState } from 'react'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'
import { MapPin, Zap, Package } from 'lucide-react'
import OrderConfirmation from '../pages/OrderConfirmation'

const Checkout = () => {
  const { cartTotal, clearCart, cart } = useCart();

  const [deliveryDetails, setDeliveryDetails] = useState({
    name: "",
    address: "",
    city: "",
    zip: "",
    country: ""
  });

  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDeliveryDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    setIsConfirmed(true);
  };

  if (isConfirmed) {
    return <OrderConfirmation deliveryDetails={deliveryDetails} />;
  }

  return (
    <>
      {/* Header */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 pt-8">
        <h2 className="text-4xl font-extrabold text-white mb-10">
          Finalize Order
        </h2>
      </div>

      {/* Main Grid */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* LEFT: FORM */}
        <div className="lg:col-span-2 p-6 md:p-7 bg-gray-800 rounded-2xl shadow-xl border border-gray-800">

          <h3 className="text-2xl font-bold text-orange-500 mb-6 flex items-center space-x-2 border-b border-gray-700 pb-3">
            <MapPin className="w-6 h-6" />
            <span>Shipping Information</span>
          </h3>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {Object.keys(deliveryDetails).map((key) => (
              <div key={key}>
                <label className="block text-sm text-gray-300 capitalize mb-1">
                  {key === "zip" ? "Pin Code" : key}
                </label>

                <input
                  type={key === "zip" ? "number" : "text"}
                  name={key}
                  value={deliveryDetails[key]}
                  required
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-lg bg-gray-900 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            ))}

            <button
              type="submit"
              className="w-full py-3 bg-orange-600 text-white font-bold rounded-full hover:bg-orange-700 transition"
            >
              PAY ₹{cartTotal.toFixed(2)}
            </button>
          </form>
        </div>

        {/* RIGHT: ORDER SUMMARY */}
        <div className="lg:col-span-1 p-6 bg-gray-900 rounded-2xl shadow-xl border border-gray-800 sticky top-20 h-fit max-w-sm mx-auto lg:mx-0">

          <h3 className="text-xl font-bold text-white mb-4 border-b border-gray-700 pb-2 flex items-center space-x-2">
            <Package className="w-5 h-5 text-orange-500 inline-block mr-2" />
            <span>Summary</span>
          </h3>

          <div className="space-y-2 text-gray-400 mb-6">
            {cart.map((item) => (<div key={item.id} className='flex justify-between text-base border-b border-gray-800 pb-2'>
              <span className='trucate text-gray-300'>{item.name}</span>
              <span className='font-medium text-orange-300'>{(item.price * item.quantity).toFixed(2)}</span>
            </div>))}


            <div className="space-y-3 text-gray-400">

              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-white font-semibold">
                  ₹{cartTotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-400">Free</span>
              </div>

              <div className="flex justify-between border-t border-gray-700 pt-3">
                <span className="font-bold text-white">Total</span>
                <span className="text-orange-400 font-bold">
                  ₹{cartTotal.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkout;
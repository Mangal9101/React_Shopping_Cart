import React from 'react'
import { CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

const OrderConfirmation = ({ deliveryDetails }) => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-10">

      <div className="w-full max-w-xl bg-gray-900 rounded-2xl sm:rounded-3xl shadow-2xl border border-green-700 text-white text-center p-5 sm:p-7 md:p-10">

        {/* Icon */}
        <CheckCircle className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-green-500 mx-auto mb-4 sm:mb-5" />

        {/* Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3">
          Order Confirmed!
        </h2>

        {/* Message */}
        <p className="text-xs sm:text-sm md:text-base text-gray-300 mb-5 sm:mb-6 leading-relaxed">
          Your transaction has been completed successfully.  
          A confirmation email has been sent to your registered email address.
        </p>

        {/* Address Box */}
        <div className="bg-green-900/30 border border-green-700 rounded-lg sm:rounded-xl p-3 sm:p-4 text-left text-green-300 text-xs sm:text-sm max-w-sm mx-auto">
          <p className="font-semibold text-sm sm:text-base mb-1">
            {deliveryDetails?.name}
          </p>
          <p className="break-words">{deliveryDetails?.address}</p>
          <p className="break-words">
            {deliveryDetails?.city}, {deliveryDetails?.zip}, {deliveryDetails?.country}
          </p>
        </div>

        {/* Button */}
        <Link
          to="/"
          className="mt-6 sm:mt-8 w-full sm:w-auto inline-flex items-center justify-center px-6 py-2.5 sm:py-3 bg-orange-600 text-white font-semibold rounded-full hover:bg-orange-700 transition text-xs sm:text-sm md:text-base"
        >
          Continue Shopping
        </Link>

      </div>
    </div>
  )
}

export default OrderConfirmation
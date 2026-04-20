import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import { Link } from 'react-router-dom'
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
  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 bg-gray-900 min-h-screen rounded-2xl shadow-xl mt-24 mb-10 p-6 md:p-10 border border-gray-800">

        <Link to={'/'}>
          <button className='cursor-pointer flex items-center text-gray-400 hover:text-orange-400 transition duration-200 mb-8 font-medium text-base'>
            <ChevronLeft className='w-5 h-5 mr-2 text-orange-400' />
            <span>Back to All Products</span>
          </button>
        </Link>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-1'>
          <div className='w-full'>
            <img src={product?.image} alt={product?.name} className='w-[400px] h-[400px] rounded-2xl shadow-lg shadow-gray-900/50 object-cover border-4 border-gray-800' />
          </div>

          <div className='flex flex-col justify-between'>
            <div>
              <h1 className='text-3xl font-extrabold text-white mb-4'>{product?.name}</h1>
            </div>

            <p className='text-3xl font-extrabold text-orange-400 mb-4'> &#8377; {product?.price.toFixed(2)} </p>

            <h2 className='text-xl font-bold text-gray-200 mb-2 border-b border-e-orange-900/50 pb-2 flex items-center space-x-2'>
              <Tag className='w-5 h-5 text-orange-500 inline-block mr-2' />
              <span>Product Overview</span>
            </h2>

            <p className='text-gray-500 text-lg leading-relaxed mb-3'>{product?.description}</p>

            <ul className='space-y-3 text-gray-300 p-4 bg-gray-800 rounded-xl border border-gray-700 '>
              <li className='flex items-center space-x-3 text-md '>
                <Zap className='w-5 h-5 text-orange-500' />
                <span>High-Quality, Professional Grade Materials</span>
              </li>

              <li className='flex items-center space-x-3 text-md '>
                <Zap className='w-5 h-5 text-orange-500' />
                <span>Comprehensive 1-Year Manufacturer Warranty</span>
              </li>

              <li className='flex items-center space-x-3 text-md '>
                <Zap className='w-5 h-5 text-orange-500' />
                <span>Immediate Shipping For In-Stock Items</span>
              </li>
            </ul>

            <div className='mt-5 space-y-4 flex justify-center items-center flex-col'>
              <button onClick={() => addToCart(product)}
                className=' w-full py-3 bg-orange-600 text-white font-semibold rounded-full shadow-lg shadow-orange-800/50 cursor-pointer hover:bg-orange-700 transition duration-300 flex items-center justify-center space-x-2 transform hover:ring-4 hover:ring-orange-500/30 uppercase tracking-wider'>
                <ShoppingCart className='w-5 h-5 text-orange-400' />
                <span>Add to Cart</span>
              </button>

              <Link to={'/'} className=' w-full py-3 border-1 border-orange-600 text-orange-400 font-semibold rounded-full shadow-lg  cursor-pointer hover:bg-orange-900/50 transition duration-300 flex items-center justify-center space-x-2 transform hover:ring-4 hover:ring-orange-500/30 uppercase tracking-wider'>
                Keep Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ProductDetail

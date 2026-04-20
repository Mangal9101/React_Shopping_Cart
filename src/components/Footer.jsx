import React from 'react'

const Footer = () => {
  return (
    <>
      <div>
        <footer className='bg-gray-950 text-gray-500 text-center p-6 border-t border-gray-800 mt-8'> 
          <p className='text-sm '>
            &copy; {new Date().getFullYear()} Manglesh Patidar. All rights reserved. |{"    "}
             <span className='font-bold text-orange-500'>
            Advanced E-Commerce Simulation
            </span>
          </p>
        </footer>

      </div>
    </>
  )
}

export default Footer

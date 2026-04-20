import React from 'react'
import SearchFilter from '../components/SearchFilter'
import CategoryFilter from '../components/CategoryFilter'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
import { useState } from 'react'


const ProductList = () => {
  const { products } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory; 
  });

  return (
    <>
      <div className="container mx-auto px-4 md:px-8 pt-8">
        <SearchFilter searchTerm = {searchTerm} setSearchTerm={setSearchTerm}/>
        <CategoryFilter selectedCategory ={selectedCategory} setSelectedCategory={setSelectedCategory} />
        <h2 className='text-xl font-extrabold mx-auto px-4 md:px-4 pt-3 '>Featured  Gear ({products.length} Items)</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-4 justify-center items-center">
          {filteredProducts.map((product, index) => <ProductCard key={index} product={product} />)}
        </div>
      </div>
    </>
  )
};

export default ProductList

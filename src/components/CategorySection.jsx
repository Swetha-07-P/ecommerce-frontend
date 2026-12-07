import React from 'react'
import man from '../assets/images/man.png'
import women from '../assets/images/women.png'
import kids from '../assets/images/kids.png'

const categories=[
  {
    title: 'Men',
    imageUrl: man
  },
  {
    title: 'women',
    imageUrl: women
  },
  {
    title: 'kids',
    imageUrl: kids
  },
  

];
const CategorySection = () => {
  return (
    <div className='container mx-auto grid grid cols-1 sm:grid-cols-3 gap-6 '>
      {categories.map((category,index)=>(
        <div key={index} className='relative h-64 transform transition-transform duration-300 hover:scale-105 cursor-pointer'>
          <img src={category.imageUrl} alt="" className='w-full h-full object-cover rounded-lg shadow-md'/>
          <div className='mt-3 text-center'>
            {/* <p className='text-black-700 text-sm font-semibold hover:underline bg-black/50 px-2 py-2 rounded'>View All</p> */}
            </div>
          </div>
        ))}
    </div>
  )
}

export default CategorySection
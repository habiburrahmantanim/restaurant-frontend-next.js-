import { pizzas } from '@/data'
import Link from 'next/link'
import React from 'react'


const categorypage = () => {
  return (
    <div className='flex flex-wrap  text-red-500 '>
      {pizzas.map(item => (
        <Link className='w-full h-[60vh] border-r-2 border-b-2 border-red-500 p-4 md:w-1/2 lg:w-1/3 flex flex-col justify-between group odd:bg-gray-300' href={`/product/${item.id}`} key={item.id}>
          {/* Image container*/}
          {item.img && (
            <div className="relative h-[80%]">
              <img
                src={item.img}
                alt=''
                className='object-contain w-full h-full'
              />
            </div>
          )}
          {/* Text container */}
          <div className='flex text-center justify-between items-center px-4 font-bold uppercase group'>
            <h1 className=' text-lg font-bold'>{item.title}</h1>
            <h2 className='group-hover:hidden text-xl'>${item.price}</h2>
            <button className='text-sm hidden group-hover:block px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-all duration-300'>
              ADD TO CART
            </button>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default categorypage

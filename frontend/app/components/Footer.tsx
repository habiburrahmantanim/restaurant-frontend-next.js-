import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <div className='h-12 md:h-24 lg:px-20 text-red-500 flex items-center justify-between'>
      <Link href="/" className='font-bold text-xl'>fastfood</Link>
      <p>© 2025 fastfood. All rights reserved.</p>
    </div>
  )
}

export default Footer

import React from 'react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between py-8 px-18'>
        <h4 className='bg-black text-white px-5 py-3 rounded-full'>Manthan Kumar</h4>
        <div className='flex items-center gap-2 border-2 border-black px-5 py-2 rounded-full'>
            <span className='h-2 w-2 rounded-full bg-green-500 animate-pulse'></span>
            <button className='uppercase tracking-widest text-sm font-black bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 bg-clip-text text-transparent'>Software Developer</button>
        </div>
    </div>
  )
}

export default Navbar
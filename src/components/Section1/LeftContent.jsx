import React from 'react'

const LeftContent = () => {
  return (
    <div className='h-full w-1/4 bg-blue-300 p-8 flex flex-col justify-between'>
        <div>
            <p className='text-sm font-semibold tracking-widest uppercase text-gray-600 mb-4'>Est. 2025</p>
            <h3 className='text-5xl font-bold leading-tight'>Building <br /><span className='text-blue-700'>Digital</span> <br /> Experiences</h3>
        </div>
        <div>
            <p className='text-sm font-medium text-gray-700 mb-6'>Turning ideas into fast, responsive & modern web applications.</p>
            <div className='text-6xl'>
                <i className="ri-arrow-right-up-line"></i>
            </div>
        </div>
    </div>
  )
}

export default LeftContent
import React from 'react'
import Link from 'next/link'

function Navigation() {
  return (
    <div className='max-w-7xl mx-auto border-b-1 border-neutral-300 flex justify-between items-center'>
            <img src="/NextLogo.png" alt='logo' className='w-50 '/>
            <div className='flex gap-5 px-2'>
                <Link href='/' className='hover:bg-amber-500 hover:transition duration-700 p-2 rounded-xl px-4'>Home</Link>
                <Link href='/collection' className='hover:bg-amber-500 hover:transition duration-700 p-2 rounded-xl px-4'>Collection</Link>
                <Link href='/about' className='hover:bg-amber-500 hover:transition duration-700 p-2 rounded-xl px-4'>About</Link>
                <Link href='/contact' className='hover:bg-amber-500 hover:transition duration-700 p-2 rounded-xl px-4'>Contact</Link>
            </div>
            <div className='flex  w-1/3 justify-between px-4'>
                <div className='flex w-[80%]'>
                    <input type='text' placeholder='Enter item' className='border border-amber-500 w-full px-2 rounded-tl-xl rounded-bl-xl focus:outline-none'/>
                    <button className='border border-amber-500 rounded-tr-xl rounded-br-xl'><img src='/search.png' className='w-8 px-2 '></img></button>
                </div>
                <button className=' bg-amber-500 px-3 rounded-xl py-1'>Login</button>
            </div>  
    </div>
  )
}

export default Navigation
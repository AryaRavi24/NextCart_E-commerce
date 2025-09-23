import React from 'react'

function Footer() {
  return (
    <div className='flex gap-3 py-15 text-center'>
        <div className='w-1/3 p-3'>
            <img src="/NextLogo.png" className='w-50'/>
            <p>This is a good shopping site. Please shop from here and do support us.</p>
        </div>
        <div className='w-1/3 p-3'>
            <h1 className='text-lg font-semibold'>COMPANY</h1>
            <ul className='mt-2'>
                <li>Home</li>
                <li>About Us</li>
                <li>Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>
        <div className='w-1/3 p-3'>
            <h1 className='text-lg font-semibold'>GET IN TOUCH</h1>
            <p>Next cart</p>
            <p>Near WestFort,Thrissur</p>
            <p>ph: 1234567890</p>
            <p>contact@gmail.com</p>
        </div>

    </div>
  )
}

export default Footer
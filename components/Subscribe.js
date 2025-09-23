import React from 'react'

function Subscribe() {
  return (
    <div className='text-center mt-4 p-4'>
        <h1 className='text-2xl'>Subscribe now & get 20% off</h1>
        <p></p>
        <div className=' max-w-4xl mx-auto mt-4'>
            <input type='text' placeholder='Enter email' className='border border-amber-500 w-1/2 px-3 py-1 rounded-tl-lg rounded-bl-lg'/>
            <button className=' px-3 py-1 rounded-tr-lg rounded-br-lg border border-amber-500 bg-amber-500'>Subscribe</button>
        </div>
    </div>
  )
}

export default Subscribe
import React from 'react'
import { Button } from '../button'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <div className='flex flex-col items-center mx-56 mt-16 gap-9'> 
        <h1 className='font-extrabold text-[60px] text-center mt-16 mb-4'>
          <span className='text-[#f56651]'>Discover Your Next Adventure with AI</span> : Personalized Itineraries at Your Fingertips
        </h1>
        <br />
        <br />
        <p className='text-center text-xl text-gray-500 mb-8'>
          Discover Your Next Adventure with AI: Personalized Itineraries at Your Fingertips
        </p>
        <br />
        <Link to={'/create-trip'}>
        <Button >Get Started, It's Free</Button>
        </Link>
    </div>
  )
}

export default Hero
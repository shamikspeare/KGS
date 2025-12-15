import React from 'react'
import heroimage from "../assets/heroimage.png"

const Hero = () => {
  return (
    <div id='home-hero' className="relative flex justify-center items-center min-h-screen overflow-hidden perspective-1000" style={{ backgroundColor: 'hsla(0, 0%, 100%, 0.51)' }}>
      <img src={heroimage} alt="" className='absolute inset-0 w-full h-full object-cover animate-zoom-pulse' />
      <div className="absolute inset-0 z-10 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at center, transparent 40%, hsla(0, 0%, 0%, 0.81) 100%), linear-gradient(to top, hsla(0, 0%, 0%, 0.3) 0%, transparent 20%), linear-gradient(to bottom, hsla(0, 0%, 0%, 0.3) 0%, transparent 20%)'
      }} />
      <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none" />
      <div className='absolute inset-0 flex justify-center items-center z-20 pointer-events-none'>
        <h1 className="text-[70px] font-bold bg-gradient-to-r from-white via-blue-300 to-white bg-clip-text text-transparent">TITLE GOES HERE</h1>
      </div>
    </div>
  )

}

export default Hero

import React from 'react'
import Hero from './pages/Hero'
import ImageBanner from './pages/ImageBanner'
import AboutMe from './pages/AboutMe'
import Devstack from './pages/Devstack'
import StackCarousel from './pages/StackCarousel'

const About = () => {
  return (
    <div className='flex flex-col items-center w-full' >
      <Hero/>
      <ImageBanner/>
      <AboutMe/>
      <Devstack/>
      <StackCarousel/>
    </div>
  )
}

export default About
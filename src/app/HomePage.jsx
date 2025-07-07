import React from 'react'
import HeroSection from './components/home-page/HeroSection';
import StepSection from './components/home-page/StepSection';
import CareerAccelerator from './components/home-page/CareerAccelerator';
import LearningPathways from './components/home-page/LearningPathways';
import OurFocus from './components/home-page/OurFocus';
import Testimonials from './components/home-page/Testimonials';
import BlogSlider from './components/home-page/BlogSlider';
import Provider from './util/Provider';



const HomePage = () => {
  return (
    <>
    <HeroSection />
    <StepSection />
    <CareerAccelerator />
    <LearningPathways /> 
    <OurFocus/>
    <Testimonials />
    <BlogSlider/>

  
    </>
  )
}

export default HomePage;
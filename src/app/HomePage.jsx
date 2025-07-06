import React from 'react'
import HeroSection from '../components/home-page/herosection';
import StepSection from '../components/home-page/StepSection';
import CareerAccelerator from '../components/home-page/CareerAccelerator';
import LearningPathways from '../components/home-page/LearningPathways';
import OurFocus from '../components/home-page/ourfocus';
import Testimonials from '../components/home-page/testimonials';
import BlogSlider from '../components/home-page/BlogSlider';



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
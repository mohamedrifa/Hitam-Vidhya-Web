import React from 'react'
import HeroSection from './components/home-page/HeroSection';
import StepSection from './components/home-page/StepSection';
import LearningPathways from './components/home-page/LearningPathways';
import OurFocus from './components/home-page/OurFocus';
import Testimonials from './components/home-page/Testimonials';
import BlogSlider from './components/home-page/BlogSlider';
import NineCourses from './components/home-page/NineCourses';



const HomePage = () => {
  return (
    <div >
    <HeroSection />
    <StepSection />
    <NineCourses />
    <LearningPathways /> 
    <OurFocus/>
    <Testimonials />
    <BlogSlider/>

  
    </div>
  )
}

export default HomePage;
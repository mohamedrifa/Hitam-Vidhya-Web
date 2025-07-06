import React from 'react'
import BlogPost from '../../components/blog-page/BlogPost';
import BlogCareer from '../../components/blog-page/BlogCareer';
import BlogSlider from '../../components/home-page/BlogSlider';



const Blogpage = () => {

  return (
    <>
    <BlogPost/>
    <BlogCareer />
    <BlogSlider />
    </>
  )
}

export default Blogpage;
import React from "react";
import Layout from "./app/Layout";
import { Routes, Route } from "react-router-dom";
import Blogpage from "./app/blog-page/BlogPage";
import Aboutuspage from "./app/about-us/About_us";
import EnquiryPage from "./app/enquirypage/EnquiryPage";
import Error404 from "./components/error-page/Error404";
import PrivacyPolicy from "./app/privacy-policy/PrivacyPolicy";
import CourseOverviewPage from "./app/overview/CourseOverviewPage";
import ScrollToTop from './components/ScrollToTop'
import AllCoursesPage from './app/all-courses/AllCoursesPage'
import Blog from "./components/Blog/Blog";
import HomePage from "./app/HomePage";


function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/enquiry" element={<EnquiryPage />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog-page/:id" element={<Blogpage />} />
          <Route path="/about-us" element={<Aboutuspage />} />
          <Route path="/terms-&-conditions" element={<PrivacyPolicy />} />
          <Route path="/course-overview/:id" element={<CourseOverviewPage />} />
          <Route path="/all-course" element={<AllCoursesPage />} />
          <Route path="*" element={<Error404 />} />
        </Route>
        <Route path="*" element={<Error404 />} />
      </Routes>
    </>
  );
}

export default App;

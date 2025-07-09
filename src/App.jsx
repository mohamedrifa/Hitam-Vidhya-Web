import React from "react";
import { Routes, Route } from "react-router-dom";
import Blogpage from "./app/blog-page/BlogPage";
import Aboutuspage from "./app/about-us/Aboutus";
import EnquiryPage from "./app/enquirypage/EnquiryPage";
import Error404 from "./app/components/error-page/Error404";
import PrivacyPolicy from "./app/privacy-policy/PrivacyPolicy";
import CourseOverviewPage from "./app/overview/CourseOverviewPage";
import AllCoursesPage from './app/all-courses/AllCoursesPage'

import HomePage from "./app/HomePage";
import Blogs from "./app/components/blog/Blogs";
import DefaultLayout from "./layout/DefaultLayout";
import ScrollToTop from "./app/components/shared/ScrollToTop";



function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<DefaultLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/enquiry" element={<EnquiryPage />} />
          <Route path="/blog" element={<Blogs />} />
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
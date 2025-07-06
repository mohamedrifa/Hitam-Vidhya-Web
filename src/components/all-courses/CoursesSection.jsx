import React, { useState } from "react";
import { motion } from "framer-motion";
import carddata from '../overview-page/Courses-data.json';
import { useNavigate } from "react-router-dom";

const coursesData = {
  it: [
    { image: "/All_courses/IT_Courses/full-stack.jpg" },
    { image: "/All_courses/IT_Courses/ms-office.jpg" },
    { image: "/All_courses/IT_Courses/data-science.jpg" },
    { image: "/All_courses/IT_Courses/java-fullstack.jpg" },
    { image: "/All_courses/IT_Certification/IOT.jpg" },
    { image: "/All_courses/IT_Courses/cloud-computing.jpg" },
    { image: "/All_courses/IT_Courses/cyber-security.jpg" },
    { image: "/All_courses/IT_Courses/data-analytics.jpg" },
    { image: "/All_courses/IT_Courses/data-science.jpg" },
    { image: "/All_courses/IT_Certification/SEO & SMO.jpg" },
    { image: "/All_courses/Non_IT_Certification_Courses/PPC- Advertising.jpg" },
    { image: "/All_courses/Non_IT_Certification_Courses/Marketing Strategy.jpg" },
    { image: "/All_courses/IT_Certification/MS Excel.jpg" },
    { image: "/All_courses/IT_Certification/HTML.jpg" },
    { image: "/All_courses/IT_Certification/DHTML & CSS.jpg" },
    { image: "/All_courses/IT_Certification/javascript.jpg" },
    { image: "/All_courses/IT_Certification/my-sql.jpg" },
    { image: "/All_courses/IT_Certification/ui-ux.jpg" },
    { image: "/All_courses/IT_Certification/PHP.jpg" },
    { image: "/All_courses/IT_Certification/wordpress.jpg" },
    { image: "/All_courses/IT_Certification/flutter.jpg" },
    { image: "/All_courses/IT_Certification/MS Excel.jpg" },
    { image: "/All_courses/IT_Certification/MS Word.jpg" },
    { image: "/All_courses/IT_Certification/MS PowerPoint.jpg" },
    { image: "/All_courses/IT_Certification/MS Outlook.jpg" },
    { image: "/All_courses/IT_Certification/Java Program.jpg" },
    { image: "/All_courses/IT_Certification/Python.jpg" },
    { image: "/All_courses/IT_Certification/ui-ux.jpg" },
    { image: "/All_courses/IT_Certification/IOT.jpg" },
    { image: "/All_courses/IT_Courses/cloud-computing.jpg" },
    { image: "/All_courses/IT_Courses/cyber-security.jpg" },
    { image: "/All_courses/IT_Courses/data-analytics.jpg" },
    { image: "/All_courses/IT_Courses/data-science.jpg" }
  ],

  nonIt: [
    { image: "/All_courses/Non_IT_Certification_Courses/Marketing Strategy.jpg" },
    { image: "/All_courses/Non_IT_Courses/QMS & PMP.jpg" },
    { image: "/All_courses/Non_IT_Courses/Videography & Photography.jpg" },
    { image: "/All_courses/Non_IT_Certification_Courses/Six Sigma.jpg" },
    { image: "/All_courses/Non_IT_Certification_Courses/HR Management.jpg" },
    { image: "/All_courses/Non_IT_Certification_Courses/ISO.jpg" },
    { image: "/All_courses/Non_IT_Certification_Courses/PMP.jpg" },
    { image: "/All_courses/Non_IT_Certification_Courses/Videography.jpg" },
    { image: "/All_courses/Non_IT_Certification_Courses/Personal Branding Modelling.jpg" },
    { image: "/All_courses/Non_IT_Certification_Courses/Video & Photo.jpg" },
    { image: "/All_courses/Non_IT_Certification_Courses/Photography.jpg" },
    { image: "/All_courses/Non_IT_Certification_Courses/Logo Design.jpg" },
    { image: "/All_courses/Non_IT_Certification_Courses/Marketing Strategy.jpg" },
    { image: "/All_courses/Non_IT_Certification_Courses/PPC- Advertising.jpg" },
    { image: "/All_courses/Non_IT_Certification_Courses/content-writing.jpg" }
  ],
};

// Helper: Merge detailed course data with images by index
const mergeCoursesWithImages = (detailedArr, imagesArr) =>
  detailedArr.map((course, i) => ({
    ...course,
    image: imagesArr[i]?.image || "/default.jpg",
  }));

const getRandom = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const chunkArray = (arr, size = 3) =>
  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) => arr.slice(i * size, i * size + size));

const CourseCard = ({ course, activeTab, isMobile = false, index, onClick }) => {
  const basePrice = parseInt(course.fees, 10) || 0; // fallback 0
  const original = basePrice + Math.round(basePrice * 0.3);
  const offer = basePrice;

  const motionProps = isMobile
    ? {
        initial: { opacity: 0, x: 50 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.5, delay: index * 0.1 },
        whileHover: { scale: 1.02, y: -2 },
        whileTap: { scale: 0.98 },
      }
    : {};

  return (
    <motion.button
      onClick={onClick}
      {...motionProps}
      className={`bg-white rounded-2xl border border-gray-200 text-left overflow-hidden ${
        isMobile
          ? "flex-shrink-0 w-[75%] transition-all hover:shadow-sm"
          : "shadow-lg transform transition duration-300 hover:scale-105"
      }`}
      style={isMobile ? { scrollSnapAlign: "start" } : {}}
    >
      <div className={`${isMobile ? "h-48" : "h-52"} overflow-hidden`}>
        <img
          src={course.image}
          alt={course.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      <div className="p-5 md:p-6">
        <p className="text-sm text-gray-500 mb-1">by HITAM Vidhya</p>
        <h3 className="font-semibold text-lg mb-2">{course.name}</h3>
        <p className="text-xs text-gray-700 mb-2">
          {course.type} | {activeTab === "it" ? "IT Course" : "Non-IT Course"}
        </p>
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>⏳ {course.duration}</span>
          <span>🎓 {getRandom(50, 500)} Students</span>
        </div>
        <hr className="my-3 border-gray-200" />
        <div className="flex justify-between items-center">
          <div>
            <span className="line-through text-red-400 text-sm mr-2">₹{original}</span>
            <span className="font-bold text-green-600">₹{offer}</span>
          </div>
          <span className="text-green-600 hover:underline text-sm">View Details</span>
        </div>
      </div>
    </motion.button>
  );
};

const CoursesSection = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("it");

  const detailedIt = carddata.IT || [];
  const detailedNonIt = carddata.nonIT || [];
  const mergedIt = mergeCoursesWithImages(detailedIt, coursesData.it);
  const mergedNonIt = mergeCoursesWithImages(detailedNonIt, coursesData.nonIt);

  const courses = activeTab === "it" ? mergedIt : mergedNonIt;
  const courseRows = chunkArray(courses, 3);

  return (
    <section className="max-w-7xl mx-auto pl-2 py-10">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          READY TO REIMAGINE <br /> YOUR CAREER?
        </h1>
        <p className="text-sm md:text-base text-gray-600">
          Get the skills and real-world experience employers <br /> want with Career Accelerators.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-6 mb-6 md:hidden">
        {["it", "nonIt"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded ${
              activeTab === tab
                ? "text-green-800 bg-gradient-to-b from-green-100 to-green-300 shadow-sm"
                : "text-gray-600"
            }`}
          >
            ⌘ {tab === "it" ? "IT Courses" : "Non IT Courses"}
          </button>
        ))}
      </div>

      <div className="hidden md:flex justify-center gap-12 mb-6">
        {["it", "nonIt"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-sm md:text-base font-semibold px-10 transition-colors duration-300 ${
              activeTab === tab ? "text-gray-900" : "text-gray-400 hover:text-gray-800"
            }`}
          >
            {tab === "it" ? "💻 IT Courses" : "📚 Non - IT Courses"}
          </button>
        ))}
      </div>

      <div className="border-t border-gray-400 w-3/4 mb-14 ml-36 hidden md:block"></div>

      {/* MOBILE */}
      <div className="md:hidden space-y-10">
        {[0, 1, 2].map((rowIndex) => (
          <motion.div
            key={rowIndex}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div
              className="flex gap-4 overflow-x-auto pb-2 pt-5"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                WebkitOverflowScrolling: "touch",
                scrollSnapType: "x mandatory",
              }}
            >
              {courses
                .filter((_, i) => i % 3 === rowIndex)
                .map((course, index) => (
                  <CourseCard
                    key={index}
                    course={course}
                    activeTab={activeTab}
                    isMobile
                    index={index}
                    onClick={() => navigate(`/Course-Overview/${encodeURIComponent(course.name)}`)}
                  />
                ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* DESKTOP */}
      <div className="hidden md:block space-y-12">
        {courseRows.map((row, rowIndex) => (
          <motion.div
            key={rowIndex}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {row.map((course, index) => (
              <CourseCard
                key={index}
                course={course}
                activeTab={activeTab}
                onClick={() => navigate(`/Course-Overview/${encodeURIComponent(course.name)}`)}
              />
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CoursesSection;

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const getRandom = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const chunkArray = (arr, size = 3) =>
  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  );

const CourseCard = ({ course, activeTab, isMobile = false, index, onClick }) => {
  const basePrice = parseInt(course.fees, 10) || 0;
  const discount = course.discount || 0;
  const offer = basePrice;
  const original = basePrice + Math.round(basePrice * discount / 100);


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
      className={`bg-white rounded-2xl border border-gray-200 m-4 text-left overflow-hidden ${
        isMobile
          ? "flex-shrink-0 w-[75%] transition-all hover:shadow-sm"
          : "shadow-lg transform transition duration-300 hover:scale-105"
      }`}
      style={isMobile ? { scrollSnapAlign: "start" } : {}}
    >
      <div className={`${isMobile ? "h-48" : "h-52"} overflow-hidden`}>
        <img
          src={course.template_image || "/default.jpg"}
          alt={course.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      <div className="p-5 md:p-6">
        <p className="text-sm text-gray-500 mb-1">by HITAM Vidhya</p>
        <h3 className="font-semibold text-lg mb-2">{course.name}</h3>
        <p className="text-xs text-gray-700 mb-2">
          {course.type} | {activeTab === "IT" ? "IT Course" : "Non-IT Course"}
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
  const [activeTab, setActiveTab] = useState("IT");
  const [allCourses, setAllCourses] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL;
        const response = await axios.get(`${API_URL}/courses`);
        const data = response.data?.data || [];
        setAllCourses(data);
      } catch (err) {
        console.error("Error fetching course data:", err);
      }
    };

    fetchData();
  }, []);

  const filteredCourses = allCourses.filter(
    (course) => course.category.toUpperCase() === activeTab.toUpperCase()
  );

  const courseRows = chunkArray(filteredCourses, 3);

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
        {["IT", "NON IT"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded ${
              activeTab === tab
                ? "text-green-800 bg-gradient-to-b from-green-100 to-green-300 shadow-sm"
                : "text-gray-600"
            }`}
          >
            ⌘ {tab === "IT" ? "IT Courses" : "NON IT Courses"}
          </button>
        ))}
      </div>

      <div className="hidden md:flex justify-center gap-12 mb-6">
        {["IT", "NON IT"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-sm md:text-base font-semibold px-10 transition-colors duration-300 ${
              activeTab === tab ? "text-gray-900" : "text-gray-400 hover:text-gray-800"
            }`}
          >
            {tab === "IT" ? "💻 IT Courses" : "📚 Non IT Courses"}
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
              {filteredCourses
                .filter((_, i) => i % 3 === rowIndex)
                .map((course, index) => (
                  <CourseCard
                    key={index}
                    course={course}
                    activeTab={activeTab}
                    isMobile
                    index={index}
                    onClick={() =>
                      navigate(`/course-overview/${encodeURIComponent(course._id)}`)
                    }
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
                onClick={() =>
                  navigate(`/course-overview/${encodeURIComponent(course._id)}`)
                }
              />
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CoursesSection;

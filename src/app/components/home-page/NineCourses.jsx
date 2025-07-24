import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import CourseCard from "../CourseCard";
import SkeletonCard from "../loader/SkeletonCard.jsx";
import axios from "axios";

// Chunk array into groups of 3
const chunkArray = (arr, size = 3) =>
  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  );

const NineCourses = () => {
  const [courseList, setCourseList] = useState([]);
  const [activeTab, setActiveTab] = useState("IT");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchCourses = async () => {
    setLoading(true);
    setError(null);

    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const response = await axios.get(`${API_URL}/courses`, {
        params: {
          page: 1,
          limit: 9,
          category: activeTab,
        },
      });

      setCourseList(response.data?.data || []);
    } catch (err) {
      console.error("Error fetching courses:", err);
      setError("Failed to load courses.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [activeTab]);

  const courseRows = Array.isArray(courseList) ? chunkArray(courseList, 3) : [];

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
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
            ⌘ {tab === "IT" ? "IT Courses" : "Non IT Courses"}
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
            {tab === "IT" ? "💻 IT Courses" : "📚 Non - IT Courses"}
          </button>
        ))}
      </div>

      <div className="border-t border-gray-400 w-3/4 mb-14 mx-auto hidden md:block"></div>

      {/* Loading */}
      {loading ? (
        <>
          <div className="md:hidden space-y-10">
            {[0, 1, 2].map((rowIndex) => (
              <div key={rowIndex} className="flex gap-4 overflow-x-auto pb-2 pt-5">
                {[...Array(3)].map((_, index) => (
                  <SkeletonCard key={index} isMobile />
                ))}
              </div>
            ))}
          </div>

          <div className="hidden md:block space-y-12">
            {[...Array(3)].map((_, rowIndex) => (
              <div
                key={rowIndex}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {[...Array(3)].map((_, index) => (
                  <SkeletonCard key={index} />
                ))}
              </div>
            ))}
          </div>
        </>
      ) : error ? (
        <div className="text-center py-10 text-red-500">
          {error}
          <button
            onClick={fetchCourses}
            className="ml-4 text-green-600 hover:underline"
          >
            Retry
          </button>
        </div>
      ) : courseList.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          No {activeTab} courses found.
        </div>
      ) : (
        <>
          {/* Mobile */}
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
                  {Array.isArray(courseList)
                    ? courseList
                        .filter((_, i) => i % 3 === rowIndex)
                        .map((course, index) => (
                          <CourseCard
                            key={course._id}
                            course={course}
                            activeTab={activeTab}
                            isMobile
                            index={index}
                            onClick={() =>
                              navigate(`/course-overview/${course._id}`)
                            }
                          />
                        ))
                    : null}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Desktop */}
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
                {row.map((course) => (
                  <CourseCard
                    key={course._id}
                    course={course}
                    activeTab={activeTab}
                    onClick={() => navigate(`/course-overview/${course._id}`)}
                  />
                ))}
              </motion.div>
            ))}
          </div>
        </>
      )}

      {/* View All Button */}
      <div className="mt-10 text-center">
        <button
          onClick={() => navigate("/all-course")}
          className="px-6 py-2 border border-green-600 text-green-600 rounded hover:bg-green-50 transition text-sm font-semibold inline-block"
        >
          View Courses
        </button>
      </div>
    </section>
  );
};

export default NineCourses;

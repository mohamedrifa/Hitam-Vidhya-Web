import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import CourseCard from "../CourseCard";
import axios from "axios";

const chunkArray = (arr, size = 3) =>
  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) => 
    arr.slice(i * size, i * size + size)
  );

const getRandom = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;


const CoursesSection = () => {
  const [courseList, setCourseList] = useState([]);
  const [activeTab, setActiveTab] = useState("IT");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 9,
    hasMore: true
  });
  
  const navigate = useNavigate();

  const filteredCourses = courseList.filter(item => 
    activeTab === "IT" ? item.category === "IT" : item.category === "NON IT"
  );
  const courseRows = chunkArray(filteredCourses, 3);

  const fetchCourses = async (page = 1, limit = 9) => {
    setLoading(true);
    setError(null);
    
    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const response = await axios.get(`${API_URL}/courses`, {
        params: {
          page,
          limit,
          category: activeTab
        }
      });

      const { data, pagination: resPagination } = response.data;
      
      setCourseList(prev => page === 1 ? data : [...prev, ...data]);
      setPagination({
        page: resPagination.page,
        limit: resPagination.limit,
        hasMore: resPagination.hasNextPage
      });
    } catch (err) {
      console.error("Error fetching courses:", err);
      setError("Failed to load courses. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = () => {
    fetchCourses(pagination.page + 1, pagination.limit);
  };

  const handleTabChange = (tab) => {
    if (tab !== activeTab) {
      setActiveTab(tab);
      setCourseList([]);
      setPagination(prev => ({ ...prev, page: 1, hasMore: true }));
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [activeTab]);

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
            onClick={() => handleTabChange(tab)}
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
            onClick={() => handleTabChange(tab)}
            className={`text-sm md:text-base font-semibold px-10 transition-colors duration-300 ${
              activeTab === tab ? "text-gray-900" : "text-gray-400 hover:text-gray-800"
            }`}
          >
            {tab === "IT" ? "💻 IT Courses" : "📚 Non - IT Courses"}
          </button>
        ))}
      </div>

      <div className="border-t border-gray-400 w-3/4 mb-14 mx-auto hidden md:block"></div>

      {/* Loading State */}
      {loading && pagination.page === 1 && (
        <div className="text-center py-10">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="text-center py-10 text-red-500">
          {error}
          <button 
            onClick={() => fetchCourses()} 
            className="ml-4 text-green-600 hover:underline"
          >
            Retry
          </button>
        </div>
      )}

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
                    key={course._id}
                    course={course}
                    activeTab={activeTab}
                    studentCount={getRandom(50,500)}
                    isMobile
                    index={index}
                    onClick={() => navigate(`/course-overview/${course._id}`)}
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

      {/* Load More Button */}
      {pagination.hasMore && (
        <div className="flex justify-center mt-8">
          <button
            onClick={handleLoadMore}
            disabled={loading}
            className={`bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Loading..." : `More ${activeTab} Courses`}
          </button>
        </div>
      )}
    </section>
  );
};

export default CoursesSection;
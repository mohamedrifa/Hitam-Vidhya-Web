import { motion } from "framer-motion";

const getRandom = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const CourseCard = ({ course, activeTab, isMobile = false, index, onClick }) => {


  const {discount}=course

  const basePrice = parseInt(course.fees, 10) || 0; // fallback 0
  const original = basePrice + Math.round(basePrice * parseInt(discount)/100);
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
          src={course.template_image}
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


export default CourseCard
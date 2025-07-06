import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// Floating + Entering Curve Component
const FloatingCurve = ({ src, alt, className, direction = "left", delay = 0 }) => {
  const initialX = direction === "left" ? -100 : 100;

  return (
    <motion.img
      src={src}
      alt={alt}
      className={`absolute ${className}`}
      initial={{ opacity: 0, x: initialX }}
      whileInView={{ opacity: 1, x: 0 }}
      animate={{ y: [0, -10, 0] }}
      transition={{
        x: { type: "spring", stiffness: 50, damping: 20, delay },
        opacity: { duration: 0.5, delay },
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        },
      }}
    />
  );
};

const DesktopFooter = () => {
  return (
    <div className="w-full relative bg-gradient-to-b from-[#fffcf500] to-[#F7C500] py-16 px-4 flex flex-col md:flex-row items-start md:justify-left overflow-hidden text-left">
      {/* Floating Curves - Shown on all screen sizes now */}
      <FloatingCurve src="/curve-top-left.png" alt="Top Left" className="top-6 left-10 w-20 md:w-28" direction="left" delay={0} />
      <FloatingCurve src="/curve-top-right.png" alt="Top Right" className="top-6 right-10 w-20 md:w-28" direction="right" delay={0.2} />
      <FloatingCurve src="/curve-bottom-left.png" alt="Bottom Left" className="bottom-10 left-[30%] w-12 md:w-16" direction="left" delay={0.4} />
      <FloatingCurve src="/curve-bottom-center.png" alt="Bottom Center" className="bottom-12 left-[50%] w-14 md:w-20" direction="right" delay={0.6} />
      <FloatingCurve src="/curve-bottom-right.png" alt="Bottom Right" className="bottom-10 right-[10%] w-12 md:w-16" direction="right" delay={0.8} />

      {/* Main Content */}
      <div className="max-w-2xl mx-auto md:ml-64 w-full">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4 leading-snug font-jakarta">
          Enquire Now And Start Your Journey <br className="hidden md:block" />
          <span className="text-gray-900">Toward Digital Excellence.</span>
        </h2>
        <p className="text-sm text-gray-700 italic mb-3 max-w-md">
          With Hitam Vidya, your satisfaction is our priority. If you're not completely
          satisfied with your learning experience within your course duration, we’ll refund
          your investment, no questions asked.
        </p>
        <p className="text-green-700 font-semibold mb-5">
          Kick start your Career Now.
        </p>
        <Link
          to="/all-course"
          className="bg-white text-green-700 border border-green-700 font-semibold py-2 px-6 rounded-md inline-flex items-center gap-2 hover:bg-green-100 transition h-12"
        >
          Enquire Now
          <img src="/circle-arrow.png" alt="arrow icon" className="w-5 h-5" />
        </Link>

      </div>
    </div>
  );
};

export default DesktopFooter;

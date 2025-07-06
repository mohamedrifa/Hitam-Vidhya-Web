import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-screen-xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Content */}
        <motion.div
          className="text-center md:text-left w-full md:max-w-[550px] flex flex-col"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* ===== Mobile Specific Order ===== */}
          <div className="md:hidden">
            {/* Welcome Text */}
            <p className="text-black text-sm font-semibold mb-2 uppercase tracking-wide">
              Welcome to HitamVidhya
            </p>

            {/* Heading */}
            <h1 className="text-3xl font-extrabold text-gray-900 leading-snug mb-4">
              <span className="text-black">
                DEEP INTO <br className="hidden md:block" />
                THE WORLD <br className="hidden md:block" />
                OF KNOWLEDGE
              </span>
            </h1>

            {/* Image */}
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            >
              <img
                src="/Frame-1.png"
                alt="Hero"
                className="rounded-tl-[60px] rounded-tr-[60px] w-full max-w-lg mx-auto shadow-lg mb-6"
              />
            </motion.div>

            {/* Description */}
            <p className="text-sm text-gray-700 mb-6 leading-relaxed text-justify">
              Accelerate your career advancement and unlock your full potential with our specialized training programs. Designed for individuals seeking personal growth, professional development, and long-term success, our expert-led courses provide the tools, skills, and guidance needed to thrive in today’s competitive landscape. Whether you're aiming to boost your resume, switch industries, or climb the corporate ladder, our programs empower you to take control of your future and turn ambition into achievement.
            </p>

            {/* Enquiry Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
            >
              <Link
                to="/enquiry"
                className="text-green-600 border border-green-600 px-6 py-3 rounded hover:bg-green-100 transition duration-300 inline-block"
              >
                Enquiry
              </Link>
            </motion.div>
          </div>

          {/* ===== Desktop View ===== */}
          <div className="hidden md:block w-full">
            {/* Welcome Text */}
            <p className="text-black text-sm font-semibold mb-2 uppercase tracking-wide">
              Welcome to HitamVidhya
            </p>

            {/* Heading */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-snug md:leading-tight mb-4 md:mb-6">
              <span className="text-black">
                DEEP INTO <br className="hidden md:block" />
                THE WORLD <br className="hidden md:block" />
                OF KNOWLEDGE
              </span>
            </h1>

            {/* Description */}
            <p className="text-sm md:text-base text-gray-700 mb-6 md:mb-8 leading-relaxed text-justify">
              Accelerate your career advancement and unlock your full potential with our specialized training programs. Designed for individuals seeking personal growth, professional development, and long-term success, our expert-led courses provide the tools, skills, and guidance needed to thrive in today’s competitive landscape. Whether you're aiming to boost your resume, switch industries, or climb the corporate ladder, our programs empower you to take control of your future and turn ambition into achievement.
            </p>

            {/* Enquiry Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
            >
              <Link
                to="/enquiry"
                className="text-green-600 border border-green-600 px-6 py-3 rounded hover:bg-green-100 transition duration-300 inline-block"
              >
                Enquiry
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* ===== Image for Desktop Only ===== */}
        <motion.div
          className="hidden md:block"
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
        >
          <img
            src="/Frame-1.png"
            alt="Hero"
            className="rounded-tl-[60px] w-full max-w-[500px] mx-auto shadow-lg"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

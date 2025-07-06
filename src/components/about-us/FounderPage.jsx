import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const founders = [
  {
    image: '/founder-1.png',
    name: 'DR. ASTRO ACHARYA V. S. HARI HARA SUDAN',
    title: 'FOUNDER & CHIEF ASTROLOGER, HITAM NEWGEN EVOLUTIONS PVT. LTD.',
    description:
      'Dr. Hari Hara Sudan is a distinguished fourth-generation astrologer who transitioned from a thriving IT career to pursue his lifelong calling in Vedic sciences. With over 25 years of experience and a Ph.D. in Astrology, he is celebrated for his deep expertise across Vedic Astrology, Palmistry, Numerology, Gemology, and Nameology. As the visionary behind Hitam Newgen Evolutions Pvt. Ltd., Dr. Sudan has pioneered a unique blend of traditional wisdom and modern insights. His offerings range from personalized astrology consultations to herbal remedies and professional training programs. His work has gained global recognition, empowering countless individuals to achieve clarity, holistic well-being, and spiritual transformation.',
  },
  {
    image: '/vision-1.png',
    name: 'MR. ARJUN DEV',
    title: 'FOUNDER & SPIRITUAL MENTOR, HITAMVIDHYA INNOVATIONS',
    description:
      'Mr. Arjun Dev is a renowned visionary and third-generation expert in the field of ancient sciences, who made a remarkable shift from the corporate technology world to embrace his passion for holistic practices. With a career spanning more than two decades, and advanced certifications in Astrology and allied sciences, he is widely respected for his in-depth mastery in Vedic Astrology, Numerology, Palmistry, Gemology, and Spiritual Sciences. As the founder of HitamVidhya Innovations, Mr. Dev has skillfully integrated timeless wisdom with contemporary approaches. His services include personalized astrological consultations, spiritual mentoring, natural healing therapies, and specialized training programs. With clients from around the world, he continues to guide individuals towards self-awareness, personal growth, and holistic well-being.',
  },
];

const arrowIcon = '/icon-left.png';

const TypingText = ({ text, speed = 0.03, className = '' }) => {
  const container = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: { staggerChildren: speed },
    },
  };

  const child = {
    hidden: { opacity: 0, y: -10 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.span variants={container} initial="hidden" animate="show" className={className}>
      {text.split('').map((char, index) => (
        <motion.span key={index} variants={child}>
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
};

const FounderPage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % founders.length);
  };

  const animationVariants = {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -100 },
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 100 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="max-w-5xl mx-auto"
    >
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-800">
        Meet Our Founder
      </h1>

      {/* ===== Desktop View ===== */}
      <div className="hidden md:flex bg-white rounded-xl h-[500px] shadow-lg border border-gray-200 overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={founders[currentIndex].name}
            variants={animationVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.6 }}
            className="flex w-full"
          >
            <div className="flex-1 flex justify-center items-center h-[500px] pl-8">
              <img
                src={founders[currentIndex].image}
                alt={founders[currentIndex].name}
                className="rounded-lg object-cover w-full h-auto max-h-[600px]"
              />
            </div>

            <div className="w-px h-[400px] bg-black ml-10 mt-[50px]" />

            <div className="w-2/3 p-10 flex flex-col justify-center">
              <div className="mb-4">
                <h2 className="text-lg font-bold text-gray-900 leading-snug">
                  <TypingText text={founders[currentIndex].name} className="block" />
                  <TypingText text={founders[currentIndex].title} className="block text-sm mt-1" speed={0.02} />
                </h2>
              </div>
              <p className="text-[13px] text-gray-700 text-justify leading-relaxed">
                {founders[currentIndex].description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        <button
          onClick={handleNext}
          className="absolute bottom-5 right-8 hover:bg-green-700 rounded-full w-10 h-10 flex items-center justify-center shadow-md"
          aria-label="Next"
        >
          <img src={arrowIcon} alt="Next" className="w-9 h-9" />
        </button>
      </div>

      {/* ===== Mobile View ===== */}
      <div className="md:hidden bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden p-5 space-y-4 m-5 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={founders[currentIndex].name}
            variants={animationVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.6 }}
          >
            <div className="w-full flex justify-center">
              <img
                src={founders[currentIndex].image}
                alt={founders[currentIndex].name}
                className="rounded-lg object-cover w-full max-w-sm"
              />
            </div>

            <div className="text-center mt-4">
              <h2 className="text-base font-bold text-gray-900">
                <TypingText text={founders[currentIndex].name} />
              </h2>
              <p className="text-xs text-gray-600 mt-1">
                <TypingText text={founders[currentIndex].title} speed={0.02} />
              </p>
            </div>

            <p className="text-[13px] text-gray-700 text-justify leading-relaxed mt-2">
              {founders[currentIndex].description}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-center pt-4">
          <button
            onClick={handleNext}
            className="hover:bg-green-700 rounded-full w-10 h-10 flex items-center justify-center shadow-md"
            aria-label="Next"
          >
            <img src={arrowIcon} alt="Next" className="w-9 h-9" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default FounderPage;

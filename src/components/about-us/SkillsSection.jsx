import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="bg-white py-12 px-4 text-center mt-9">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="max-w-3xl mx-auto"
      >
        <motion.h1
          initial={{ scale: 0.95, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="text-3xl sm:text-4xl font-bold text-green-700 leading-tight"
        >
          Skills Are The Key To Unlocking <br /> Potential
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-6 text-gray-700 italic text-sm sm:text-base leading-relaxed"
        >
          Whether you're looking to learn a new skill, strengthen your team’s potential, or contribute
          your knowledge to others, HitamVidhya is your reliable partner in personal and professional
          development. As a premier platform for online and industry-relevant training, we are
          dedicated to guiding you toward your goals and empowering your journey through practical
          learning and transformative education.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default SkillsSection;

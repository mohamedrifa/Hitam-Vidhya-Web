import React from "react";
import { motion } from "framer-motion";

const pathways = [
  {
    id: 1,
    title: "REFINE YOUR SKILLS",
    description:
      "Advance your career with our expert-led learning programs. Whether you're beginning or enhancing expertise, our courses equip you with practical skills and in-depth knowledge for success.",
    img: "/learn-1.png",
    reverse: false,
  },
  {
    id: 2,
    title: "GAIN YOUR EXPERIENCE",
    description:
      "Enhance your learning with our immersive experiences. Collaborate with professionals on real-world projects, bridging the gap between theory and execution.",
    img: "/learn-2.png",
    reverse: true,
  },
  {
    id: 3,
    title: "INTERACTIVE WORKSHOPS",
    description:
      "Participate in our engaging workshops to deepen your understanding and enhance your skills. Work alongside peers and experts to address real-world challenges.",
    img: "/learn-3.png",
    reverse: false,
  },
  {
    id: 4,
    title: "PERSONALIZED TRAINING",
    description:
      "Maximize your potential through our tailored training programs. Our personalized approach helps you develop the skills needed to reach your professional aspirations.",
    img: "/learn-4.png",
    reverse: true,
  },
];

const LearningPathways = () => {
  return (
    <section className=" py-16 px-8 flex flex-col items-center">
      {/* Header */}
      <div className="text-center max-w-4xl mb-12">
        <p className="text-green-600 text-[14px] font-semibold mb-2">
          OUR UNIQUE OFFERINGS
        </p>
        <h2 className="text-[32px] font-extrabold text-gray-900 leading-snug">
          NAVIGATE OUR LEARNING PATHWAYS
        </h2>
      </div>

      {/* Content Blocks */}
      <div className="space-y-20 w-full max-w-6xl">
        {pathways.map((item) => (
          <motion.div
            key={item.id}
            className={`flex flex-col md:flex-row ${
              item.reverse ? "md:flex-row-reverse" : ""
            } items-center gap-10`}
            initial={{ opacity: 0, x: item.reverse ? 100 : -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.02 }}
          >
            <motion.img
              src={item.img}
              alt={item.title}
              className="w-full md:w-[460px] rounded-xl shadow-md"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
            />
            <div className="max-w-md text-left">
              <h3 className="text-green-600 text-[16px] font-bold mb-2">
                {item.title}
              </h3>
              <p className="text-gray-700 text-[14px] leading-relaxed text-justify">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default LearningPathways;

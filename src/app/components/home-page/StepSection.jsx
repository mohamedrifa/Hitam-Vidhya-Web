import React from "react";
import { motion } from "framer-motion";

const steps = [
  {
    title: "Join the Community",
    description: "Connect with thousands of learners around the world.",
    image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "Showcase Your Work",
    description: "Display your skills by uploading completed projects.",
    image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "Build a Professional Resume",
    description: "Use our smart builder to craft the perfect resume.",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "Expand Your Network",
    description: "Grow your network by interacting with mentors and peers.",
    image: "https://images.pexels.com/photos/3184395/pexels-photo-3184395.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "Attend Expert Workshops",
    description: "Join workshops and live sessions conducted by industry pros.",
    image: "https://images.pexels.com/photos/3184398/pexels-photo-3184398.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    title: "Get Certified",
    description: "Receive official certification after completing training.",
    image: "https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg?auto=compress&cs=tinysrgb&w=800"
  }
];

const StepSection = () => {
  return (
    <section className="min-h-screen py-10 px-4 relative overflow-hidden">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center mb-12 relative z-10"
      >
        <motion.h3
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-green-600 font-bold text-lg uppercase tracking-widest mb-4 inline-block px-4 py-1 bg-green-100 rounded-full"
        >
          ✨ Take the First Step ✨
        </motion.h3>
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-3xl md:text-4xl font-black text-gray-900 mb-6 leading-tight"
        >
          STEP INTO <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 via-green-600 to-yellow-500">A BRIGHTER FUTURE</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-gray-700 max-w-2xl mx-auto text-sm leading-relaxed font-medium"
        >
          Embrace new opportunities and elevate your potential with our specialized programs. From personal growth to career advancement and professional development, ignite your path to success today.
        </motion.p>
      </motion.div>

      {/* Desktop View */}
      <div className="hidden lg:block max-w-6xl mx-auto">
        <div className="space-y-20">
          {steps.map((step, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isLeft ? -200 : 200, scale: 0.8 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 1.2,
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 80,
                }}
                className={`flex items-center gap-16 ${isLeft ? "flex-row" : "flex-row-reverse"}`}
              >
                {/* Image */}
                <motion.div
                  whileHover={{ scale: 1.05, rotate: isLeft ? 2 : -2 }}
                  className="w-1/2 relative group"
                >
                  <div className="relative">
                    <div
                      className={`absolute -inset-4 bg-gradient-to-br ${
                        index % 3 === 0
                          ? "from-yellow-400 to-green-500"
                          : index % 3 === 1
                          ? "from-green-400 to-yellow-500"
                          : "from-yellow-500 to-green-400"
                      } rounded-2xl transform rotate-1 group-hover:rotate-2 transition-transform duration-500`}
                    ></div>
                    <div className="relative bg-white rounded-xl p-4 shadow-xl">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-56 object-cover rounded-lg"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Text */}
                <div className="w-1/2">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-500 text-white font-bold rounded-full flex items-center justify-center text-sm shadow-md">
                        {index + 1}
                      </div>
                      <h3 className="text-3xl font-black text-gray-900 leading-snug">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-base text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Mobile View */}
      <div className="lg:hidden max-w-sm mx-auto">
        <div className="space-y-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100, rotate: -10 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                type: "spring",
                stiffness: 100,
              }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="relative"
            >
              <div className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-yellow-300">
                <img src={step.image} alt={step.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-green-500 text-white font-bold rounded-full flex items-center justify-center text-xs shadow">
                      {index + 1}
                    </div>
                    <h3 className="text-xl font-black text-gray-900">{step.title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">{step.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StepSection;

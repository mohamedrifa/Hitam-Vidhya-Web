import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How do I register for the course, and what payment options are available?",
    answer: "You can register on our website using debit/credit cards, UPI, or net banking.",
  },
  {
    question: "Will I need a powerful computer to take this course?",
    answer: "No, any computer with internet access will work just fine.",
  },
  {
    question: "How will I know if UI/UX design is the right career for me?",
    answer: "The course begins with an intro module to help you decide.",
  },
  {
    question: "How is this course different from free online resources?",
    answer: "We offer structured content, mentorship, and hands-on projects.",
  },
  {
    question: "Will I get a certificate after completing the course?",
    answer: "Yes, you'll get a certificate upon successful completion.",
  },
];

function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const [openMobileIndex, setOpenMobileIndex] = useState(null);

  const toggleDesktop = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const toggleMobile = (index) => {
    setOpenMobileIndex(openMobileIndex === index ? null : index);
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center px-4">

      {/* ✅ Enhanced Desktop View with Decorative Elements */}
      <div className="hidden md:block w-full max-w-6xl min-h-[700px] bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 rounded-2xl p-10 text-white relative overflow-hidden shadow-2xl">
        {/* Enhanced Decorative Background Elements */}
        <div className="absolute top-10 right-10 w-32 h-32 bg-yellow-400 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-yellow-300 rounded-full opacity-15 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-green-300 rounded-full opacity-20 blur-2xl"></div>
        <div className="absolute top-1/3 right-1/3 w-28 h-28 bg-yellow-200 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-1/3 right-20 w-20 h-20 bg-green-400 rounded-full opacity-15 blur-2xl"></div>

        {/* Animated Floating Elements */}
        <motion.div
          animate={{ 
            y: [0, -15, 0],
            rotate: [0, 10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-16 left-16 w-12 h-12 bg-yellow-400 rounded-full opacity-40 shadow-lg"
        ></motion.div>
        
        <motion.div
          animate={{ 
            y: [0, 20, 0],
            x: [0, 10, 0],
            rotate: [0, -15, 0]
          }}
          transition={{ 
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-24 right-16 w-8 h-8 bg-yellow-300 rounded-full opacity-50"
        ></motion.div>

        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.7, 0.3],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
          className="absolute top-1/2 right-12 w-6 h-6 bg-green-300 rounded-full"
        ></motion.div>

        <motion.div
          animate={{ 
            y: [0, -8, 0],
            x: [0, -5, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute top-1/4 left-1/2 w-10 h-10 bg-yellow-200 rounded-full opacity-35"
        ></motion.div>

        <motion.div
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/2 left-12 w-14 h-14 border-2 border-yellow-400 rounded-full opacity-30"
        ></motion.div>

        {/* Geometric Shapes */}
        <motion.div
          animate={{ 
            rotate: [0, 45, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5
          }}
          className="absolute top-20 right-1/3 w-8 h-8 bg-green-400 opacity-25 transform rotate-45"
        ></motion.div>

        <motion.div
          animate={{ 
            y: [0, -12, 0],
            rotate: [0, -30, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.8
          }}
          className="absolute bottom-16 left-1/3 w-6 h-12 bg-yellow-300 opacity-20 rounded-full"
        ></motion.div>

        {/* Content with enhanced z-index */}
        <div className="relative z-20">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-6xl font-bold text-center mb-12 mt-20"
            style={{
              background: 'linear-gradient(45deg, #ffffff, #fbbf24, #ffffff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              backgroundSize: '200% 200%'
            }}
          >
            <motion.span
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{ duration: 4, repeat: Infinity }}
              style={{
                background: 'linear-gradient(45deg, #ffffff, #fbbf24, #ffffff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                backgroundSize: '200% 200%'
              }}
            >
              FAQ
            </motion.span>
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4 border border-white/30 ml-24 mr-32 rounded-xl backdrop-blur-sm bg-white/10 p-6 shadow-xl"
          >
            {faqs.map((faq, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="border-t first:border-t-0 border-white/20"
              >
                <motion.button
                  className="w-full flex justify-between items-center px-6 py-4 text-left hover:bg-yellow-400/20 transition-all duration-300 outline-none focus:ring-0 group rounded-lg"
                  onClick={() => toggleDesktop(index)}
                  whileHover={{ 
                    backgroundColor: "rgba(251, 191, 36, 0.2)",
                    scale: 1.01
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="font-bold group-hover:text-yellow-200 transition-colors duration-300">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ 
                      rotate: openIndex === index ? 180 : 0,
                      scale: openIndex === index ? 1.1 : 1
                    }}
                    transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
                  >
                    {openIndex === index ? (
                      <Minus className="w-5 h-5 text-yellow-300" />
                    ) : (
                      <Plus className="w-5 h-5 group-hover:text-yellow-300 transition-colors duration-300" />
                    )}
                  </motion.div>
                </motion.button>
                
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, y: -10 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -10 }}
                      transition={{ 
                        duration: 0.4,
                        type: "spring",
                        stiffness: 100,
                        damping: 15
                      }}
                      className="overflow-hidden"
                    >
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                        className="px-6 pb-4"
                      >
                        <div className="bg-gradient-to-r from-yellow-400/20 to-green-400/20 rounded-lg p-4 border-l-4 border-yellow-400 shadow-inner">
                          <p className="text-sm text-white/90 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Additional Decorative Corner Elements */}
        <div className="absolute top-0 left-0 w-20 h-20 border-l-4 border-t-4 border-yellow-400 opacity-30 rounded-tl-2xl"></div>
        <div className="absolute bottom-0 right-0 w-20 h-20 border-r-4 border-b-4 border-yellow-400 opacity-30 rounded-br-2xl"></div>
      </div>

      {/* ✅ Mobile View with Green & Yellow Theme */}
      <div className="md:hidden w-full min-h-screen bg-gradient-to-br from-green-600 via-emerald-600 to-green-800 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-yellow-300 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-green-300 rounded-full blur-2xl"></div>
          <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-yellow-200 rounded-full blur-2xl"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 px-4 py-8 min-h-screen flex flex-col">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 pt-8"
          >
            <motion.h2 
              className="text-4xl sm:text-5xl font-bold mb-4"
              style={{
                background: 'linear-gradient(45deg, #ffffff, #fbbf24, #ffffff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              FAQ
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-white/80 text-sm"
            >
              Find answers to commonly asked questions
            </motion.p>
          </motion.div>

          {/* FAQ Container */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex-1 max-w-md mx-auto w-full"
          >
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
              <div className="p-6 space-y-1">
                {faqs.map((faq, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="border-b border-white/20 last:border-b-0"
                  >
                    <motion.button
                      className="w-full flex justify-between items-start px-4 py-4 text-left hover:bg-yellow-400/20 transition-all duration-300 rounded-xl group"
                      onClick={() => toggleMobile(index)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="font-semibold text-white text-sm leading-relaxed pr-4 group-hover:text-yellow-200 transition-colors">
                        {faq.question}
                      </span>
                      <motion.div
                        animate={{ 
                          rotate: openMobileIndex === index ? 180 : 0,
                          scale: openMobileIndex === index ? 1.1 : 1
                        }}
                        transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
                        className="flex-shrink-0 mt-1"
                      >
                        {openMobileIndex === index ? (
                          <Minus className="w-5 h-5 text-yellow-300" />
                        ) : (
                          <Plus className="w-5 h-5 text-white group-hover:text-yellow-300 transition-colors" />
                        )}
                      </motion.div>
                    </motion.button>
                    
                    <AnimatePresence>
                      {openMobileIndex === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, y: -10 }}
                          animate={{ opacity: 1, height: "auto", y: 0 }}
                          exit={{ opacity: 0, height: 0, y: -10 }}
                          transition={{ 
                            duration: 0.4,
                            type: "spring",
                            stiffness: 100,
                            damping: 15
                          }}
                          className="overflow-hidden"
                        >
                          <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3, delay: 0.1 }}
                            className="px-4 pb-4"
                          >
                            <div className="bg-gradient-to-r from-yellow-400/20 to-green-400/20 rounded-xl p-4 border-l-4 border-yellow-400">
                              <p className="text-white/90 text-sm leading-relaxed">
                                {faq.answer}
                              </p>
                            </div>
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Floating Elements */}
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-20 right-6 w-8 h-8 bg-yellow-400 rounded-full opacity-60"
          ></motion.div>
          
          <motion.div
            animate={{ 
              y: [0, 15, 0],
              x: [0, 5, 0]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute bottom-32 left-8 w-6 h-6 bg-yellow-300 rounded-full opacity-40"
          ></motion.div>

          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
            className="absolute top-1/3 right-8 w-4 h-4 bg-green-300 rounded-full"
          ></motion.div>
        </div>
      </div>
    </div>
  );
}

export default FaqSection;
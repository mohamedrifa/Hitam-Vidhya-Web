import React from "react";
import { motion } from "framer-motion";

export default function HitamVidhyaHome() {
  const heading = (
    <motion.h2
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, type: "spring", stiffness: 100 }}
      className="text-xs font-semibold tracking-widest backdrop-blur-sm mx-auto text-center py-2 mt-3"
    >
      ABOUT US
    </motion.h2>
  );

  const content = (
    <>
      <motion.h1
        className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        Welcome <br />
        <motion.span
          className="text-green-600"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.7, type: "spring", stiffness: 120 }}
        >
          To HitamVidhya
        </motion.span>
      </motion.h1>
      <motion.p
        className="text-sm lg:text-base text-gray-600 max-w-2xl leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.9 }}
      >
        At HitamVidhya, we empower professionals, students, and enthusiasts with
        advanced skills and forward-thinking knowledge. Through specialized
        programs, we bridge education and industry gaps by offering career-relevant
        high-quality learning experiences.
      </motion.p>
    </>
  );

  const floatingElements = [
    {
      className: "absolute top-20 left-10 w-12 h-12 bg-green-200 rounded-full opacity-60 blur-lg",
      animate: { y: [0, -15, 0], rotate: [0, 5, 0] },
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
    },
    {
      className: "absolute bottom-32 left-20 w-8 h-8 bg-yellow-300 rounded-full opacity-50",
      animate: { y: [0, 20, 0], x: [0, 10, 0] },
      transition: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 },
    },
  ];

  const desktopImages = (
    <>
      <img
        src="/About-us/aboutus-circle.png"
        alt="Background Curve"
        className="absolute top-0 left-[200px] lg:left-[220px] h-[400px] lg:h-[350px] object-contain z-0"
      />
      <img
        src="/about-bg-2.png"
        alt="Girl Smiling"
        className="relative z-10 w-full max-w-sm lg:max-w-md xl:max-w-lg ml-16 lg:ml-24"
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute top-16 right-16 w-6 h-6 bg-green-400 rounded-full"
      />
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-20 right-8 w-10 h-10 border-2 border-yellow-400 rounded-full opacity-60"
      />
    </>
  );

  return (
    <div>
      {/* Desktop & Mobile Views */}
      <div className="relative overflow-hidden">
        {/* Desktop View */}
        <div className="hidden md:block relative">
          {heading}
          <section className="grid grid-cols-2 items-center px-6 lg:px-12 xl:px-16">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.3, type: "spring", stiffness: 80 }}
              className="flex flex-col justify-center items-start text-left space-y-6 z-10 pr-8"
            >
              {content}
              {floatingElements.map((el, idx) => (
                <motion.div key={idx} className={el.className} animate={el.animate} transition={el.transition} />
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.5, delay: 0.6, type: "spring", stiffness: 70 }}
              className="relative flex justify-center items-center z-10"
            >
              {desktopImages}
            </motion.div>
          </section>
          {/* Dotted Background Image - Now inside overflow-hidden */}
          <motion.img
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.5, delay: 1.2 }}
            src="/About-us/Ornament 1.png"
            alt="Dotted Background"
            className="absolute bottom-[-130px] right-0 h-[250px] object-contain z-0"
          />
        </div>

        {/* Mobile View */}
        <div className="md:hidden flex flex-col items-center text-center px-4 sm:px-6 relative space-y-6">
          {heading}
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2, type: "spring", stiffness: 100 }}
            className="text-3xl sm:text-4xl font-bold z-10 leading-tight"
          >
            Welcome <br />
            <motion.span
              className="text-green-600"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              To HitamVidhya
            </motion.span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-sm sm:text-base text-gray-600 z-10 leading-relaxed max-w-lg px-2"
          >
            At HitamVidhya, we empower professionals, students, and enthusiasts with
            advanced skills and forward-thinking knowledge. Through specialized
            programs, we bridge education and industry gaps by offering career-relevant
            high-quality learning experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="relative flex justify-center items-center z-10 w-full h-[280px] sm:h-[320px]"
          >
            <img src="/About-us/aboutus-circle.png" alt="Curve" className="absolute left-0 h-[300px] sm:h-[350px] object-contain z-0" />
            <img src="/about-bg-2.png" alt="Girl" className="relative z-10 w-[20rem] sm:w-[24rem] max-w-full" />
            {[
              { className: "absolute top-8 right-4 w-6 h-6 bg-green-300 rounded-full opacity-70", animate: { y: [0, -10, 0], rotate: [0, 10, 0] }, duration: 3 },
              { className: "absolute bottom-12 left-4 w-4 h-4 bg-yellow-400 rounded-full opacity-60", animate: { y: [0, 12, 0], x: [0, 5, 0] }, duration: 4, delay: 1 },
              { className: "absolute top-1/2 right-8 w-3 h-3 bg-green-400 rounded-full", animate: { scale: [1, 1.2, 1], opacity: [0.3, 0.7, 0.3] }, duration: 2.5, delay: 0.5 },
            ].map((el, idx) => (
              <motion.div
                key={idx}
                className={el.className}
                animate={el.animate}
                transition={{ duration: el.duration, repeat: Infinity, ease: "easeInOut", delay: el.delay || 0 }}
              />
            ))}
          </motion.div>
        </div>

        {/* Footer - now inside overflow-hidden */}
        <motion.footer
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="bg-green-700 w-screen py-6 sm:py-8 text-center relative z-30"
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            color: "transparent",
            WebkitTextStroke: "1px white",
            textTransform: "uppercase",
          }}
        >
          <motion.span
            className="text-xl sm:text-2xl lg:text-3xl tracking-wider px-4 inline-block"
            animate={{
              scale: [1, 1.05, 1],
              textShadow: ["0 0 0px rgba(255,255,255,0.5)", "0 0 20px rgba(255,255,255,0.8)", "0 0 0px rgba(255,255,255,0.5)"],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            We Will Find The Job Of Your Dream
          </motion.span>
          {[{ left: 10, delay: 0, duration: 8 }, { right: 10, delay: 2, duration: 6 }].map((el, idx) => (
            <motion.div
              key={idx}
              className="absolute w-2 h-2 bg-white rounded-full opacity-50"
              style={{
                top: el.left ? "1rem" : "auto",
                left: el.left ? `${el.left}px` : "auto",
                bottom: el.right ? "1rem" : "auto",
                right: el.right ? `${el.right}px` : "auto",
              }}
              animate={{ x: [0, el.left ? 100 : -80, 0], opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: el.duration, repeat: Infinity, ease: "easeInOut", delay: el.delay }}
            />
          ))}
        </motion.footer>
      </div>
    </div>
  );
}

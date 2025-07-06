import React, { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

const StepSection = () => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  // const handlePlayVideo = () => {
  //   if (videoRef.current) {
  //     videoRef.current.play();
  //     videoRef.current.muted = false;
  //   }
  // };

  return (
    <motion.section
      ref={sectionRef}
      className="relative py-20 px-6 text-center overflow-hidden"
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={controls}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      {/* Top Text */}
      <motion.p
        className="text-green-600 text-lg font-semibold tracking-wider uppercase mb-2"
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ delay: 0.2 }}
      >
        Take the First Step
      </motion.p>

      <motion.h2
        className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2"
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ delay: 0.4 }}
      >
        STEP INTO <br className="block md:hidden" />
        A BRIGHTER FUTURE
      </motion.h2>

      <motion.p
        className="max-w-2xl mx-auto text-sm text-gray-600 mb-12"
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ delay: 0.6 }}
      >
        Embrace new opportunities and elevate your potential with our
        specialized programs. From personal growth to career advancement and
        professional development, ignite your path to success today.
      </motion.p>

      {/* ========== Desktop Layout ========== */}
      <div className="hidden md:flex relative w-full h-[600px] items-center justify-center pb-28">
        {/* Background Circle */}
        <motion.img
          src="./vid-sec/Circle.png"
          alt="Circle Background"
          className="absolute inset-0 m-auto w-[1500px] md:w-[1250px] z-0"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        />

        {/* Video */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          className="relative z-10 translate-x-2"
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ delay: 0.8 }}
        >
          <div className="rounded-xl overflow-hidden shadow-lg md:mr-16">
            <video
              ref={videoRef}
              src="./vid-sec/video.mp4"
              controls
              playsInline
              className="w-[30vw] max-w-auto h-autoaspect-[9/16] object-cover mx-auto"
            />


          </div>
        </motion.div>

      </div>

      {/* ========== Mobile Layout (No Circle) ========== */}
      <div className="md:hidden w-full flex items-center justify-center">
        <motion.div
          className="relative z-10"
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ delay: 0.8 }}
        >
          <div className="rounded-xl overflow-hidden shadow-lg relative">
            <video
              ref={videoRef}
              src="./vid-sec/video.mp4"
              controls
              playsInline
              className="aspect-[9/16] w-64 sm:w-72 md:w-80 lg:w-96 rounded-xl overflow-hidden shadow-lg"
            ></video>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default StepSection;

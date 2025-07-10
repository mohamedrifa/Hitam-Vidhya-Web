import React from "react";
import blogsData from "../../utils/blogsData.json"
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.4, 
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

function BlogPost() {
  const { id } = useParams();
  const article = blogsData.find((a) => a.id === id);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-gradient-to-b from-yellow-100 to-white py-10 px-4 flex flex-col items-center"
    >
      <motion.div variants={childVariants} className="text-center">
        <p className="text-sm uppercase tracking-widest mb-4 border border-black text-gray-800 px-3 py-1 font-bold rounded-full inline-block">
          {article.date}
        </p>
      </motion.div>

      <motion.h1
        variants={childVariants}
        className="text-3xl sm:text-4xl md:text-3xl font-semibold max-w-3xl mx-auto text-gray-900 mb-10 text-center"
      >
        “{article.title}”
      </motion.h1>

      <motion.div variants={childVariants} className="w-full max-w-3xl mb-8">
        <img
          src={article.image}
          alt={article.title}
          className="rounded-lg shadow-lg w-full object-cover"
        />
      </motion.div>

      <motion.div
        variants={childVariants}
        className="max-w-5xl text-center mx-auto py-10 px-2 sm:px-6"
      >
        <p className="text-gray-600 text-sm leading-relaxed">
          {article.description}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default BlogPost;

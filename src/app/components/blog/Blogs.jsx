import React from "react";
import { motion } from "framer-motion";
import articles from "../../utils/blogsData.json"
import { useNavigate } from "react-router-dom";



const cardAnimation = {
  whileHover: { scale: 1.03 },
  whileTap: { scale: 0.97 },
  transition: { duration: 0.2, ease: "easeInOut" }
};


const Blogs = () => {
  const navigate = useNavigate();
  return (
    <>
      {/* 💻 Desktop View */}
      <div className="hidden sm:block min-h-screen bg-white py-12 px-10">
        <div className="text-center mb-10">
          <span className="text-xs px-3 py-1 rounded-full uppercase tracking-wider font-medium">
            Blog
          </span>
          <h1 className="text-3xl font-bold mt-4">Articles & Resources</h1>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 bg-gray-900 p-4 rounded-lg">
          {articles.map((article, index) => (
            <motion.button
              key={index}
              type="button"
              className="bg-gray-900 rounded-lg overflow-hidden shadow hover:shadow-lg transition p-4 text-left"
              onClick={() => navigate(`/blog-page/${article.id}`)}
              {...cardAnimation}
            >
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-42 object-cover rounded-md mb-4"
              />
              <div className="text-white">
                <p className="text-xs text-gray-500 uppercase font-medium mb-2">
                  {article.date}
                </p>
                <h2 className="text-sm font-semibold leading-snug">
                  {article.title}
                </h2>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* 📱 Mobile View */}
      <div className="block sm:hidden text-center mb-10 mt-10">
        <span className="text-xs px-3 py-1 rounded-full uppercase tracking-wider font-medium">
          Blog
        </span>
        <h1 className="text-3xl font-bold mt-4">Articles & Resources</h1>
      </div>

      <div className="block sm:hidden bg-gray-900 rounded-[35px] overflow-hidden p-4 pt-10">
        {articles.map((article, index) => (
          <motion.button
            key={index}
            type="button"
            className="rounded-xl overflow-hidden bg-gray-800 mb-6 text-left w-full"
            onClick={() => navigate(`/blog-page/${article.id}`)}
            {...cardAnimation}
          >
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-auto object-cover"
            />
            <div className="text-white p-4">
              <p className="text-xs text-gray-400 uppercase font-medium mb-1">
                {article.date}
              </p>
              <h2 className="text-base font-bold leading-snug">
                {article.title}
              </h2>
            </div>
          </motion.button>
        ))}
      </div>
    </>
  );
};

export default Blogs;

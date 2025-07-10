import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const blogs = [
  {
    date: "AUG 15, 2024",
    title: "Why Digital Marketing is a Game Changer for Your Business",
    image: "/Blog-1.png",
  },
  {
    date: "AUG 8, 2024",
    title: "How Astrology Can Guide Your Journey",
    image: "/Blog-2.png",
  },
  {
    date: "AUG 1, 2024",
    title: "Navigating the Evolving IT Landscape",
    image: "/Blog-3.png",
  },
  {
    date: "JUL 25, 2024",
    title: "Top UX Trends You Can't Ignore in 2024",
    image: "/Blog-4.png",
  },
  {
    date: "JUL 18, 2024",
    title: "Why AI Is Reshaping Every Industry",
    image: "/Blog-5.png",
  },
];

function BlogSlider() {
  const [visibleBlogs, setVisibleBlogs] = useState(blogs.slice(0, 3));

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    if (!mq.matches) return;

    const interval = setInterval(() => {
      setVisibleBlogs((prev) => {
        const currentLastIndex = blogs.indexOf(prev[2]);
        const nextIndex = (currentLastIndex + 1) % blogs.length;
        return [...prev.slice(1), blogs[nextIndex]];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const navigate = useNavigate();
  
  const Card = ({ blog }) => (
    <div className=" flex-shrink-0 w-72 md:w-4xl overflow-hidden">
      <img
        src={blog.image}
        alt={blog.title}
        className="w-full h-44 object-cover rounded-md"
      />
      <div className="p-4">
        <p className="text-xs text-gray-500 mb-1">{blog.date}</p>
        <h3 className="text-base font-semibold text-gray-900 leading-snug">
          {blog.title}
        </h3>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-center text-[14px] text-green-600 font-semibold">
        READ THE ARTICLES
      </h2>
      <h1 className="text-center text-[32px] font-extrabold text-gray-900 mb-6">
        LATEST INSIGHTS
      </h1>
      <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12 text-base">
        At Hitam New gen Evolutions PVT. Limited, we pride ourselves on
        providing insightful and personalized astrological guidance that
        resonates with our clients. But don't just take our word for it, here's
        what our happy clients have to say about their experiences with us.
      </p>

      <div className="md:hidden overflow-x-auto scrollbar-hide">
        <div className="flex gap-6 flex-nowrap px-1">
          {blogs.map((blog) => (
            <Card key={blog.title} blog={blog} />
          ))}
        </div>
      </div>
      <div className="hidden md:flex gap-6 justify-center transition-all duration-1000 ease-in-out">
        {visibleBlogs.map((blog) => (
          <Card key={blog.title} blog={blog} />
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <button
          onClick={() => navigate("/blog")}
          className="border border-green-600 text-green-600 px-6 py-2 rounded-md hover:bg-green-600 hover:text-white transition font-medium inline-block"
        >
          View Blogs
        </button>

      </div>
    </div>
  );
}

export default BlogSlider;

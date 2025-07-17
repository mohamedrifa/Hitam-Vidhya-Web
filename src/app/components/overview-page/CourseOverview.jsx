import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CourseOfferCard from "./CourseOfferCard";
import CourseOverviewSkeleton from "../loader/CourseOverviewSkeleton";
import axios from "axios";
import ReactMarkdown from 'react-markdown';

const CourseOverview = () => {
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchData() {
    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const response = await axios.get(`${API_URL}/courses/${id}`);
      const value = response.data;

      setCourse(value);
    } catch (err) {
      console.error("Error fetching course:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return <CourseOverviewSkeleton />;
  }

  if (!course) {
    return <div className="text-red-500 font-semibold text-center mt-8">Course not found!</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Section */}
        <div className="w-full lg:flex-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 leading-tight">
            {course.name}
          </h1>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-yellow-500 text-lg sm:text-xl">⭐ {course.ratings}</span>
          </div>

          <h2 className="text-lg sm:text-xl font-semibold mb-2">Description</h2>
          <ReactMarkdown 
            components={{
              p: ({ node, ...props }) => <p className="text-gray-700 leading-relaxed mb-4 text-justify" {...props} />,
              strong: ({ node, ...props }) => <strong className="font-semibold text-black" {...props} />,
              h1: ({ node, ...props }) => <h1 className="text-xl font-bold mb-3" {...props} />,
              ul: ({ node, ...props }) => <ul className="list-disc ml-6 mb-4" {...props} />,
              li: ({ node, ...props }) => <li className="mb-1" {...props} />,
              blockquote: ({ node, ...props }) => (
                <blockquote className="border-l-4 pl-4 italic text-slate-500 my-4" {...props} />
              ),
            }}
          >
            {course.description}
          </ReactMarkdown>

          <h3 className="text-base sm:text-lg font-semibold mb-2">Course requirements</h3>
          <ul className="list-disc pl-5 space-y-1 text-gray-700 text-sm sm:text-base mb-4">
            <li>A laptop or desktop computer (Windows or Mac) with a Stable internet connection</li>
            <li>Ability to use a browser, navigate folders, and install software</li>
            <li>Motivation to build real-world projects through hands-on learning</li>
            <li>Creativity and a willingness to explore new skills in tech, design, business, or content creation</li>
            <li>No prior experience required (unless specified for advanced modules)</li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="w-full lg:w-[300px]">
          <div className="lg:sticky lg:top-16">
            <CourseOfferCard course={course} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseOverview;

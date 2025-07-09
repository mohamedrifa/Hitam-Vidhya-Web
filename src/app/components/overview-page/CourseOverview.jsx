import React from "react";
import { useParams } from "react-router-dom";
import CourseOfferCard from "./CourseOfferCard";
import cardsData from '../utils/allCardsData.json'

const CourseOverview = () => {
  const { id } = useParams();

  const course =
    cardsData.IT.find((item) => item.name === id) ||
    cardsData.nonIT.find((item) => item.name === id);

  if (!course) {
    return <div className="text-red-500 font-semibold">Course not found!</div>;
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
          {course.Description.split('\n').map((line, i) => (
            <p key={i} className="text-gray-700 text-sm sm:text-base leading-relaxed mb-2">
              {line}
            </p>
          ))}

          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 mb-6">
            <h3 className="text-base sm:text-lg font-semibold mb-3">What you will learn in this course</h3>
            <ul className="list-disc pl-5 space-y-1 text-gray-700 text-sm sm:text-base">
              {course.learn_in_this_course.split('\n').map((item, i) => (
                <li key={i}>{item.replace(/^•\s*/, '')}</li>
              ))}
            </ul>
          </div>

          <h3 className="text-base sm:text-lg font-semibold mb-2">Who this course is for:</h3>
          <ul className="list-disc pl-5 space-y-1 text-gray-700 text-sm sm:text-base mb-4">
            {course.who_this_course_for.split('\n').map((item, i) => (
              <li key={i}>{item.replace(/^•\s*/, '')}</li>
            ))}
          </ul>

          <h3 className="text-base sm:text-lg font-semibold mb-2">Course requirements</h3>
          <ul className="list-disc pl-5 space-y-1 text-gray-700 text-sm sm:text-base mb-4">
            <li>A laptop or desktop computer (Windows or Mac) with a stable internet connection</li>
            <li>Ability to use a browser, navigate folders, and install software</li>
            <li>Motivation to build real-world projects through hands-on learning</li>
            <li>Creativity and a willingness to explore new skills in tech, design, business, or content creation</li>
            <li>No prior experience required (unless specified for advanced modules)</li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="w-full lg:w-[300px]">
          <div className="lg:sticky lg:top-16">
            <CourseOfferCard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseOverview;

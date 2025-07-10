import React, { useState } from "react";
import { useParams } from "react-router-dom";
import allData from "../../utils/allCardsData.json";

const CourseOfferCard = () => {
  const { id } = useParams(); // 'id' is the course name from the URL
  const [copySuccess, setCopySuccess] = useState(false);

  // Search the course in both IT and NonIT categories
  const course =
    allData.IT.find((item) => item.name === id) ||
    allData.nonIT.find((item) => item.name === id);

 

  // Pricing calculation
  const basePrice = parseInt(course.fees, 10) || 0;
  const original = basePrice + Math.round(basePrice * 0.3);
  const offer = basePrice;

  const courseDetails = [
    {
      icon: "/price-folder/price-img-1.png",
      label: "Course Level",
      value: course.course_level || "N/A",
    },
    {
      icon: "/price-folder/price-img-2.png",
      label: "Students Enrolled",
      value: "200-300",
    },
    {
      icon: "/price-folder/price-img-3.png",
      label: "Language",
      value: "English",
    },
  ];

  const courseIncludes = [
    { icon: "/price-folder/price-img-5.png", text: "3 Month Validity" },
    { icon: "/price-folder/price-img-7.png", text: "Free exercises file & downloadable resources" },
    { icon: "/price-folder/price-img-8.png", text: "Shareable certificate of completion" },
    { icon: "/price-folder/price-img-9.png", text: "Access on mobile, tablet and TV" },
    { icon: "/price-folder/price-img-10.png", text: "Live Classes" },
    { icon: "/price-folder/price-img-7.png", text: "100% online course" },
  ];

  const handleCopyLink = () => {
    const courseLink = `${window.location.origin}/course-overview/${id}`;
    navigator.clipboard
      .writeText(courseLink)
      .then(() => {
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      })
      .catch(() => alert("Failed to copy link"));
  };

  return (
    <div className="max-w-sm mx-auto rounded-xl shadow-lg border p-6 bg-white">
      {/* Top Offer Section */}
      <div className="border-b pb-4 mb-4">
        <div className="flex justify-between items-center">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-black">₹{offer}</span>
            <span className="text-gray-400 line-through text-base">₹{original}</span>
          </div>
          <div className="bg-indigo-100 text-green-700 text-sm font-semibold px-2 py-1 rounded">
            30% OFF
          </div>
        </div>

        <div className="flex items-center text-red-600 text-sm mt-2">
          <span className="mr-2 text-lg">⏰</span>
          <span>{course.days_left || "Limited time offer!"}</span>
        </div>
      </div>

      {/* Dynamic Details Section */}
      <div className="space-y-3 text-sm text-gray-700">
        {courseDetails.map((detail, index) => (
          <div key={index} className="flex justify-between items-center">
            <div className="flex items-center">
              <img src={detail.icon} alt={detail.label} className="w-4 h-4 mr-2" />
              <span className="font-medium">{detail.label}</span>
            </div>
            <span className="text-gray-600">{detail.value}</span>
          </div>
        ))}
      </div>

      {/* Enquire Button */}
      <div className="mt-4">
        <a href={`/enquiry/${encodeURIComponent(course.name)}`} className="w-full block">
          <button className="w-full bg-green-600 text-white py-2 rounded-md font-semibold hover:bg-green-700">
            Apply Now
          </button>
        </a>
      </div>



      {/* Dynamic Course Includes */}
      <div className="mt-6 text-sm">
        <h3 className="font-semibold mb-3">This course includes:</h3>
        <ul className="space-y-2 text-gray-700">
          {courseIncludes.map((item, index) => (
            <li key={index} className="flex items-center">
              <img src={item.icon} className="w-4 h-4 mr-2" alt="Feature" />
              {item.text}
            </li>
          ))}
        </ul>
      </div>

      {/* Share Section */}
      <div className="mt-6">
        <p className="text-sm font-semibold mb-2">Share this course:</p>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyLink}
            className="flex items-center bg-[#f9fafd] px-4 py-2 rounded hover:bg-gray-200 text-sm"
          >
            <img src="/price-folder/price-img-11.png" className="w-4 h-4 mr-2" alt="Copy Link" />
            Copy link
          </button>
        </div>
        {copySuccess && (
          <div className="text-green-600 text-sm mt-2 font-semibold">
            Link Copied!
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseOfferCard;
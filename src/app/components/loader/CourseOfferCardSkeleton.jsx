import React from "react";

const CourseOfferCardSkeleton = () => {
  return (
    <div className="max-w-sm mx-auto rounded-xl shadow-lg border p-6 bg-white animate-pulse space-y-6">
      {/* Top Offer Section */}
      <div className="border-b pb-4 space-y-3">
        <div className="flex justify-between items-center">
          <div className="flex items-baseline gap-2">
            <div className="h-6 w-16 bg-gray-300 rounded"></div>
            <div className="h-4 w-12 bg-gray-200 rounded"></div>
          </div>
          <div className="h-6 w-14 bg-gray-200 rounded"></div>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 bg-gray-300 rounded-full"></div>
          <div className="h-4 w-32 bg-gray-200 rounded"></div>
        </div>
      </div>

      {/* Course Details */}
      <div className="space-y-3">
        {[1, 2, 3].map((_, idx) => (
          <div key={idx} className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 bg-gray-300 rounded"></div>
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
            </div>
            <div className="h-4 w-16 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>

      {/* Apply Now Button */}
      <div>
        <div className="h-10 w-full bg-gray-300 rounded-md"></div>
      </div>

      {/* Course Includes */}
      <div>
        <div className="h-4 w-40 bg-gray-300 rounded mb-3"></div>
        <ul className="space-y-2">
          {[...Array(6)].map((_, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <div className="h-4 w-4 bg-gray-300 rounded"></div>
              <div className="h-4 w-48 bg-gray-200 rounded"></div>
            </li>
          ))}
        </ul>
      </div>

      {/* Share Section */}
      <div className="space-y-2">
        <div className="h-4 w-32 bg-gray-300 rounded"></div>
        <div className="h-9 w-36 bg-gray-200 rounded"></div>
      </div>
    </div>
  );
};

export default CourseOfferCardSkeleton;

import React from "react";

const SkeletonCard = ({ isMobile = false }) => {
  return (
    <div
      className={`animate-pulse bg-white rounded-2xl border border-gray-200 overflow-hidden ${
        isMobile
          ? "flex-shrink-0 w-[75%] hover:shadow-sm transition-all"
          : "shadow-lg transform transition duration-300 hover:scale-105"
      }`}
      style={isMobile ? { scrollSnapAlign: "start" } : {}}
    >
      {/* Image section placeholder */}
      <div className={`${isMobile ? "h-48" : "h-52"} bg-gray-200 w-full`} />

      {/* Text content placeholder */}
      <div className="p-5 md:p-6 space-y-2">
        {/* by HITAM Vidhya */}
        <div className="h-3 bg-gray-300 rounded w-1/3 mb-2"></div>

        {/* Course name */}
        <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>

        {/* Course type and category */}
        <div className="h-3 bg-gray-200 rounded w-2/3 mb-2"></div>

        {/* Duration and Students */}
        <div className="flex justify-between mt-3 mb-3">
          <div className="h-3 bg-gray-300 rounded w-1/4"></div>
          <div className="h-3 bg-gray-300 rounded w-1/4"></div>
        </div>

        <hr className="border-gray-200 my-3" />

        {/* Price and View Details */}
        <div className="flex justify-between items-center">
          <div className="h-4 bg-gray-300 rounded w-1/3"></div>
          <div className="h-4 bg-gray-300 rounded w-1/4"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;

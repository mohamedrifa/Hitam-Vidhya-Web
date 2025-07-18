import React from "react";
import CourseOfferCardSkeleton from "./CourseOfferCardSkeleton";

const CourseOverviewSkeleton = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 animate-pulse">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Section Skeleton */}
        <div className="w-full lg:flex-1">
          {/* Title */}
          <div className="h-8 bg-gray-200 rounded w-2/3 mb-3"></div>

          {/* Rating */}
          <div className="h-5 bg-gray-300 rounded w-1/4 mb-5"></div>

          {/* Description title */}
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-2"></div>
          {/* Description content */}
          <div className="space-y-2 mb-6">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            <div className="h-4 bg-gray-200 rounded w-4/6"></div>
            <div className="h-4 bg-gray-200 rounded w-full"></div>
          </div>

          {/* Requirements title */}
          <div className="h-6 bg-gray-200 rounded w-1/2 mb-2"></div>
          {/* List items */}
          <div className="space-y-2">
            {[...Array(5)].map((_, idx) => (
              <div key={idx} className="h-4 bg-gray-200 rounded w-5/6"></div>
            ))}
          </div>
        </div>

        {/* Right Section Skeleton (Offer Card) */}
        <div className="w-full lg:w-[300px]">
            <CourseOfferCardSkeleton/>
        </div>
      </div>
    </div>
  );
};

export default CourseOverviewSkeleton;

import React from "react";
import { Link } from "react-router-dom";

export default function AboutusEnquiry() {
  return (
    <div className="flex justify-center px-4 py-6 md:py-10 mb-10">
      <div className="w-full max-w-5xl rounded-md border shadow-sm bg-[#fffffd] relative overflow-hidden flex flex-col md:flex-row items-center md:items-start text-center md:text-left p-6 md:p-8">
        {/* Decorative Image */}
        <img
          src="/About-us/Abstract Design.png"
          alt="Decoration"
          className="absolute right-4 md:right-32 top-4 md:top-0 md:bottom-0 md:my-auto h-24 md:h-[80%] opacity-20 md:opacity-100"
        />

        {/* Content */}
        <div className="z-10 max-w-2xl">
          <h2 className="text-xl md:text-3xl font-semibold text-gray-900">
            <span className="text-green-600 font-bold">Together</span>, Let’s Build Tomorrow’s Digital World
          </h2>
          <p className="mt-4 text-sm text-gray-600">
            Be part of the transformation. Collaborate, innovate, and elevate your skills with us as we drive the future of
            digital design and development. Whether you’re a beginner or a pro, our learning journey is tailored to unlock
            your creative and technical potential.
          </p>
        </div>

        {/* Button */}
        <div className="mt-6 md:mt-0 md:ml-6 z-10">
          <Link
            to="/all-course"
            className="bg-green-600 hover:bg-green-700 text-white font-medium text-sm px-5 py-2.5 rounded-md inline-block"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </div>
  );
}

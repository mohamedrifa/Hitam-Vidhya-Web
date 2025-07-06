import React from "react";
import { Link } from "react-router-dom";

export default function AboutusEnquiry() {
  return (
    <>
      {/* Desktop View */}
      <div className="hidden md:flex justify-center">
        <div className="max-w-5xl w-full rounded-md border shadow-sm flex items-center justify-between p-8 bg-[#fffffd] relative overflow-hidden">
          <img
            src="/About-us/Abstract Design.png"
            alt="Decoration"
            className="absolute right-32 top-0 bottom-0 my-auto h-[80%]"
          />
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-gray-900">
              <span className="text-green-600 font-bold">Together</span>, Let’s Build Tomorrow’s Digital World
            </h2>
            <p className="mt-4 text-sm text-gray-600">
              Be part of the transformation. Collaborate, innovate, and elevate your skills with us as we drive the future of
              digital design and development. Whether you’re a beginner or a pro, our learning journey is tailored to unlock
              your creative and technical potential.
            </p>
          </div>
          <div className="ml-6 z-10">
            <Link
              href="/enquiry"
              className="bg-green-600 hover:bg-green-700 text-white font-medium text-sm px-5 py-2.5 rounded-md inline-block"
            >
              Enquire NoW
            </Link>

          </div>
        </div>
      </div>

      {/* Mobile View */}
      <div className="flex md:hidden justify-center px-4 py-6">
        <div className="w-full rounded-md border shadow-sm bg-[#fffffd] p-6 relative overflow-hidden flex flex-col items-center text-center">
          <img
            src="/About-us/Abstract Design.png"
            alt="Decoration"
            className="absolute right-4 top-4 h-24 opacity-20"
          />
          <div className="z-10">
            <h2 className="text-xl font-semibold text-gray-900">
              <span className="text-green-600 font-bold">Together</span>, Let’s Build Tomorrow’s Digital World
            </h2>
            <p className="mt-4 text-sm text-gray-600">
              Be part of the transformation. Collaborate, innovate, and elevate your skills with us as we drive the future of
              digital design and development. Whether you’re a beginner or a pro, our learning journey is tailored to unlock
              your creative and technical potential.
            </p>
              <Link
                href="/enquiry"
                className="mt-6 bg-green-600 hover:bg-green-700 text-white font-medium text-sm px-5 py-2.5 rounded-md inline-block"
              
              >
                Enquire Now
              </Link>

          </div>
        </div>
      </div>
    </>
  );
}

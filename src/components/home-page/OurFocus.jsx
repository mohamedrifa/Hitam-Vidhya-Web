import React from 'react';
import { FaPhoneAlt, FaMapMarkerAlt, FaTags } from 'react-icons/fa';

const OurFocus = () => {
  return (
          <div
        role="region"
        aria-label="Our focus areas: training, internship, and workshop"
        className="max-w-7xl mx-4 md:mx-auto p-4 md:p-10 rounded-[30px] bg-cover bg-center shadow-md"
        style={{
          backgroundImage: "url('/focus-frame-bg.jpg')",
        }}
      >

      <div className="text-center mb-8 md:mb-10">
        <h3 className="text-[14px] md:text-[22px] font-extrabold uppercase tracking-wide">Programs</h3>
        <h1 className="text-[32px] md:text-[54px] font-extrabold">Our Focus</h1>
      </div>

      <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10 md:gap-8">
        <img
          src="/our-focus.svg"
          alt="Eye representing focus"
          className="rounded-tl-[130px] rounded-tr-[20px] rounded-br-[20px] rounded-bl-[20px] w-full max-w-xs md:max-w-md h-auto object-cover shadow-md mx-auto md:ml-24"
        />



        <div className="text-black text-center w-full max-w-sm space-y-6 mx-[140px] my-[60px]">
          <div className="flex flex-col items-center text-center space-y-2">
            <h4 className="flex items-center justify-center gap-2 font-semibold text-base md:text-lg">
              <FaPhoneAlt /> <span>Training</span>
            </h4>
            <p className="text-sm text-black/80 max-w-md">
              We focus on hands-on skills and in-depth industry knowledge to ensure you're fully
              prepared to excel in your chosen field.
            </p>
          </div>


          <div className="flex flex-col items-center text-center space-y-2">
            <h4 className="flex justify-center md:justify-start items-center gap-2 font-semibold text-base md:text-lg mb-2">
              <FaTags style={{ transform: 'scaleX(-1)' }}/> <span>Internship</span>
            </h4>
            <p className="text-sm text-black/80">
              Where you gain practical experience and industry knowledge in a professional setting.
            </p>
          </div>

          <div className="flex flex-col items-center text-center space-y-2">
            <h4 className="flex justify-center md:justify-start items-center gap-2 font-semibold text-base md:text-lg mb-2">
              <FaMapMarkerAlt /> <span>Workshop</span>
            </h4>
            <p className="text-sm text-black/80">
              Featuring interactive sessions that offer hands-on learning and in-depth knowledge.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurFocus;

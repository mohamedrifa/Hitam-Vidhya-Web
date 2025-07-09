import React from "react";

const TermsHeader = () => {
  return (
    <div className="min-h-[150px] flex flex-col items-center justify-center text-center px-4 py-10">
      <button className="border border-black px-4 py-1 rounded-full text-xs font-bold">
        PRIVACY POLICY
      </button>
      <h1 className="text-3xl md:text-4xl font-bold text-[#12151d] mt-4">
        Hitam Vidhya Terms Of Use
      </h1>
      <p className="italic text-sm mt-2 text-[#12151d]">
        Effective: June 23, 2025
      </p>
    </div>
  );
};

export default TermsHeader;

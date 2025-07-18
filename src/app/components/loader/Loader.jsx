import React from 'react';
import { Triangle } from 'react-loader-spinner';

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white gap-1">
      <Triangle
        visible={true}
        height="80"
        width="80"
        color="#018002" // updated to green
        ariaLabel="triangle-loading"
      />
      <h1 className="text-2xl font-semibold text-[#f5c600] tracking-wide animate-pulse transition duration-500 ease-in-out">
        Loading...
      </h1>
    </div>
  );
};

export default Loader;
  
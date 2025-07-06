import React, { useEffect } from "react";

const Error404 = () => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-center bg-cover bg-no-repeat"
      style={{ backgroundImage: "url('/public/error.png')" }}
    >
      <div className="text-center px-6 p-6 ">
        <img
          src="/404-error.png"
          alt="404 Error - Server Down"
          className="mx-auto w-[600px] max-w-full"
        />
        <h1 className="text-3xl md:text-4xl font-bold mt-8 text-green-900">
          Server was Down!!!
        </h1>
        <Link

          to="/"
          className="mt-6 font-bold inline-block text-black"
        >
          ⟵ <span className="hover:underline text-lg cursor-pointer">Go Home</span>
        </Link>
      </div>
    </div>
  );
};

export default Error404;

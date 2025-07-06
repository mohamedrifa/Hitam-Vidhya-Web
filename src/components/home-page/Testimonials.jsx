import { useEffect, useRef, useState } from "react";
import { BiColor } from "react-icons/bi";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const testimonials = [
  {
    name: "Manuel Rikob",
    title: "Full Stack Dev",
    text: "Working with Master in me has been an incredibly painless and enjoyable experience.",
    image: "/Testimonials/international-day-education-celebration 1.png",
  },
  {
    name: "Sarah Lee",
    title: "Front-end Engineer",
    text: "The mentorship helped me land my dream job and improve my confidence.",
    image: "/Testimonials/woman-teaching-classroom 1.png",
  },
  {
    name: "David Kim",
    title: "Backend Specialist",
    text: "Absolutely loved the structure and support from the team!",
    image: "/Testimonials/portrait-indian-pregnant-woman 1.png",
  },
];

function Testimonials() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const intervalRef = useRef(null);

  const animate = (callback) => {
    setFade(false);
    setTimeout(() => {
      callback();
      setFade(true);
    }, 300);
  };

  const startAutoSlide = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      animate(() => {
        setIndex((prev) => (prev + 1) % testimonials.length);
      });
    }, 4000);
  };

  useEffect(() => {
    startAutoSlide();
    return () => clearInterval(intervalRef.current);
  });

  const handlePrev = () => {
    animate(() =>
      setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    );
    startAutoSlide();
  };

  const handleNext = () => {
    animate(() =>
      setIndex((prev) => (prev + 1) % testimonials.length)
    );
    startAutoSlide();
  };

  return (
    <div className=" py-12 px-4 flex flex-col items-center">
      <p className="text-green-600 text-[13px] font-bold mb-2">TESTIMONIALS</p>
      <h2 className="text-[32px] font-extrabold text-center mb-2">
        WHAT OUR STUDENT SAY ABOUT US
      </h2>
      <p className="text-gray-500 text-center mb-8 max-w-xl">
        Client Success Stories from Effective Programs Achieve Rapid, Transformative Business Growth.
      </p>
      <div className="flex flex-col md:flex-row-reverse gap-6 items-center w-full max-w-4xl">
        {/* Image Box */}
        <div className="rounded-2xl overflow-hidden w-full max-w-sm h-60 sm:h-72 md:h-80">
          <img
            key={index}
            src={testimonials[index].image}
            alt={testimonials[index].name}
            className={`w-full h-full object-cover transition-all duration-500 ease-in-out transform ${
              fade ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-5"
            }`}
          />
        </div>

        {/* Testimonial Box */}
        <div className="bg-gray-900 text-white rounded-2xl p-6 w-full h-80 md:h-80 relative overflow-hidden flex flex-col justify-between max-w-sm md:max-w-md">
          <div
            key={index}
            className={`transition-all duration-500 ease-in-out transform ${
              fade ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-5"
            }`}
          >
            <p className="text-sm font-semibold text-center mt-3">
              {testimonials[index].name} &nbsp;&bull;&nbsp;&nbsp;<span className="text-[#a7aaac]">{testimonials[index].title}</span>
            </p>
            <p className="mt-4 text-2xl font-light leading-relaxed text-center ">
              “{testimonials[index].text}”
            </p>
          </div>

          {/* Buttons */}
          <div className="mt-6 flex justify-center space-x-4">
            <button
              onClick={handlePrev}
              className="bg-gray-200 hover:bg-gray-300 p-3 rounded-full transition duration-300 cursor-pointer"
            >
              <FaArrowLeft className="text-black" />
            </button>
            <button
              onClick={handleNext}
              className="bg-green-600 hover:bg-green-700 p-3 rounded-full transition duration-300 cursor-pointer"
            >
              <FaArrowRight className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimonials;

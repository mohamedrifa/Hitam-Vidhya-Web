
import React, { useEffect, useRef, useState } from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

const visions = [
  {
    title : 'Our Vision',
    text: `At HitamVidhya, our vision is to revolutionize education by aligning learning with the evolving needs of tomorrow. Our passionate educators and industry experts collaborate to deliver impactful, multi-disciplinary training.`,
    image: '/vision-1.png',
  },
  {
    title : 'Our Learning Environment',
    text: `At HitamVidhya, we offer a dynamic and supportive learning environment. Recognizing that each learner has unique needs, we provide flexible learning options to fit various schedules and learning styles. Our state-of-the-art facilities and online learning platforms offer an immersive experience that combines classroom interaction with digital convenience.`,
    image: '/vision-2.jpg',
  },
  {
    title : 'Our Training Programs',
    text: `Our Full Stack Developer Training program equips you with essential front-end and back-end skills, covering HTML, CSS, JavaScript, React, and Node.js. You'll learn to build responsive UIs, develop server-side apps, and manage databases through hands-on projects. Designed with real-world scenarios, this training prepares you for roles ranging from junior developer to full-stack engineer.`,
    image: '/vision-3.jpg',
  },
  {
    title : 'IT Services',
    text: `Our Digital Marketing Training program equips you with key skills in SEO, PPC, social media, and content marketing. You'll learn to optimize websites, create impactful content, and run successful campaigns on platforms like Google Ads and Facebook Ads. Through practical exercises and real-world case studies, you'll gain the expertise to boost brand visibility and drive measurable business growth.`,
    image: '/vision-4.png',
  },
  {
    title : 'Training',
    text: `Our Website Creation Training program teaches you to design and build professional, responsive websites using HTML, CSS, JavaScript, and popular CMS platforms like WordPress and Wix. You'll master UI/UX principles, mobile optimization, and SEO best practices through hands-on projects. This course equips you with the skills to create high-performance, user-friendly websites that rank well on search engines and deliver strong digital results.`,
    image: '/vision-5.png',
  },
];

const VisionSection = () => {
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
        setIndex((prev) => (prev + 1) % visions.length);
      });
    }, 6000);
  };

  useEffect(() => {
    startAutoSlide();
    return () => clearInterval(intervalRef.current);
  }, []);

  const handlePrev = () => {
    animate(() =>
      setIndex((prev) => (prev - 1 + visions.length) % visions.length)
    );
    startAutoSlide();
  };

  const handleNext = () => {
    animate(() => setIndex((prev) => (prev + 1) % visions.length));
    startAutoSlide();
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-6 pb-32">
      {/* Desktop View */}
      <div className="hidden md:block bg-white rounded-xl h-[450px] shadow-2xl border-spacing-7 border-gray-200 overflow-hidden">
        <div className="flex flex-col md:flex-row items-stretch justify-between">
          {/* Text Content */}
          <div
            className={`md:w-[550px] p-6 md:p-10 transition-all duration-500 ease-in-out transform ${
              fade ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'
            }`}
          >
            <h2 className="text-2xl font-bold text-green-700 mb-10 text-center mt-12">
              {visions[index].title}
            </h2>
            <p className="text-gray-700 text-sm md:text-base leading-relaxed text-justify whitespace-pre-line max-h-[300px] overflow-hidden">
              {visions[index].text}
            </p>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px bg-black h-[340px] mx-4 mt-10" />

          {/* Image */}
          <div
            className={`md:w-1/2 p-4 mt-[40px] flex justify-center items-center transition-all duration-500 ease-in-out transform ${
              fade ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'
            }`}
          >
            <img
              src={visions[index].image}
              alt="Vision"
              className="rounded-lg object-cover w-full max-w-[450px] h-[320px]"
            />
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center items-center mt-4 space-x-4">
          <button
            onClick={handlePrev}
            className="bg-gray-200 hover:bg-gray-300 p-2 rounded-full transition duration-300 cursor-pointer"
          >
            <FaArrowLeft className="text-black" />
          </button>

          <div className="flex space-x-1">
            {visions.map((_, i) => (
              <span
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i === index ? 'bg-green-500' : 'bg-gray-300'
                }`}
              ></span>
            ))}
          </div>

          <button
            onClick={handleNext}
            className="bg-green-600 hover:bg-green-700 p-2 rounded-full transition duration-300 cursor-pointer"
          >
            <FaArrowRight className="text-white" />
          </button>
        </div>
      </div>

      {/* Mobile View */}
      <div className="md:hidden bg-white rounded-xl shadow-lg border border-gray-200 p-5 space-y-6">
        <h2 className="text-xl font-bold text-green-700 text-center">
          {visions[index].title}
          </h2>

        <div className="w-full flex justify-center">
          <div className="w-[420px] h-[300px] rounded-lg overflow-hidden shadow-md">
            <img
              src={visions[index].image}
              alt="Vision"
              className="object-cover object-center w-full h-full"
            />
          </div>
        </div>

        <p className="text-sm text-gray-700 leading-relaxed text-justify">
          {visions[index].text}
        </p>

        {/* Navigation */}
        <div className="flex justify-center items-center mt-2 space-x-4">
          <button
            onClick={handlePrev}
            className="bg-gray-200 hover:bg-gray-300 p-2 rounded-full"
          >
            <FaArrowLeft className="text-black" />
          </button>

          <div className="flex space-x-1">
            {visions.map((_, i) => (
              <span
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i === index ? 'bg-green-500' : 'bg-gray-300'
                }`}
              ></span>
            ))}
          </div>

          <button
            onClick={handleNext}
            className="bg-green-600 hover:bg-green-700 p-2 rounded-full"
          >
            <FaArrowRight className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VisionSection;



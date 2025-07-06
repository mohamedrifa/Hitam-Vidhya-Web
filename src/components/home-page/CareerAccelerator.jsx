import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// Course data
const itCourses = [
  {
    id: 1,
    img: "/course_images/IT/Full Stack Development.jpg",
    title: "Full Stack Development",
    content: "Learn to build complete web applications using front-end and back-end technologies.",
  },
  {
    id: 2,
    img: "/course_images/IT/Cloud Computing.jpg",
    title: "Cloud Computing",
    content: "Master cloud platforms like AWS and Azure to manage scalable infrastructure.",
  },
  {
    id: 3,
    img: "/course_images/IT/Cybersecurity Essentials.jpg",
    title: "Cybersecurity Essentials",
    content: "Understand the fundamentals of protecting systems and networks from threats.",
  },
  {
    id: 4,
    img: "/course_images/IT/devops_engg.jpg",
    title: "DevOps Engineering",
    content: "Integrate development and operations for faster software delivery.",
  },
  {
    id: 5,
    img: "/course_images/IT/Mobile App Development.jpg",
    title: "Mobile App Development",
    content: "Build Android and iOS apps using React Native and Flutter.",
  },
  {
    id: 6,
    img: "/course_images/IT/Data Science & AI.jpg",
    title: "Data Science & AI",
    content: "Analyze data and build intelligent systems with Python and machine learning.",
  },
  {
    id: 7,
    img: "/course_images/IT/AI & Machine Learning.jpg",
    title: "AI & Machine Learning",
    content: "Explore algorithms and tools that power smart technologies.",
  },
  {
    id: 8,
    img: "/course_images/IT/Blockchain Technology.jpg",
    title: "Blockchain Technology",
    content: "Learn to create decentralized apps and smart contracts.",
  },
  {
    id: 9,
    img: "/course_images/IT/UI_UX Design.jpg",
    title: "UI/UX Design",
    content: "Design intuitive and engaging user interfaces with a user-centered approach.",
  },
];


const nonItCourses = [
  {
    id: 1,
    img: "/course_images/Non-IT/Videography.jpg",
    title: "Videography",
    content: "Learn to shoot and produce high‑quality videos using modern cameras and storytelling techniques.",
  },
  {
    id: 2,
    img: "/course_images/Non-IT/Personal Branding.jpg",
    title: "Personal Branding",
    content: "Build your professional identity and online presence to grow your influence and career.",
  },
  {
    id: 3,
    img: "/course_images/Non-IT/Photography.jpg",
    title: "Photography",
    content: "Master the art of capturing moments through camera settings, lighting, and editing.",
  },
  {
    id: 4,
    img: "/course_images/Non-IT/Video Editing.jpg",
    title: "Video Editing",
    content: "Edit raw footage into compelling video content using tools like Premiere Pro and Final Cut Pro.",
  },
  {
    id: 5,
    img: "/course_images/Non-IT/Digital Marketing_ SEO & SMO.jpg",
    title: "Digital Marketing: SEO & SMO",
    content: "Drive organic traffic and online visibility through Search Engine Optimization and Social Media Optimization.",
  },
  {
    id: 6,
    img: "/course_images/Non-IT/Digital Marketing - PPC.jpg",
    title: "Digital Marketing - PPC",
    content: "Master Pay‑Per‑Click advertising to run effective paid campaigns on Google and social media.",
  },
  {
    id: 7,
    img: "/course_images/Non-IT/SEO Based Content Writing.jpg",
    title: "SEO Based Content Writing",
    content: "Create impactful content that ranks on search engines and engages your target audience.",
  },
  {
    id: 8,
    img: "/course_images/Non-IT/Marketing Strategy.jpg",
    title: "Marketing Strategy",
    content: "Plan and execute marketing strategies that align with business goals and customer behavior.",
  },
  {
    id: 9,
    img: "/course_images/Non-IT/Logo Designer.jpg",
    title: "Logo Designer",
    content: "Design memorable logos that reflect brand identity and aesthetics using design tools.",
  },
];



// Reusable CourseCard component
const CourseCard = ({ course }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={hovered ? { scale: 1.03, y: -10 } : { scale: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="relative w-[250px] h-[320px] rounded-xl overflow-hidden shadow-md cursor-pointer flex-shrink-0"
    >
      <img
        src={course.img}
        alt={course.title}
        className="w-full h-full object-cover"
      />
      {hovered && (
        <div className="absolute inset-0 bg-black bg-opacity-50 z-10 transition-opacity duration-300" />
      )}
      <div className="absolute bottom-0 left-0 w-full text-gray-100 text-center text-sm font-bold py-2 z-20 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
        {course.title}
      </div>



      {hovered && (
        <div className="absolute inset-x-0 top-1/2 transform -translate-y-1/2 px-6 text-center text-base text-white font-medium z-20 transition-opacity duration-300">
          {course.content}
        </div>
      )}
    </motion.div>
  );
};

// Main component
const CareerAccelerator = () => {
  const [activeTab, setActiveTab] = useState("IT");
  const coursesToDisplay = activeTab === "IT" ? itCourses : nonItCourses;

  return (
    <section className="relative bg-gradient-to-tr text-gray-800 py-1 px-0 max-w-[2430px] mx-auto overflow-hidden">
      <div className="relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            READY TO REIMAGINE <br /> YOUR CAREER?
          </h1>
          <p className="text-sm md:text-base text-gray-600">
            Get the skills and real-world experience employers <br /> want with Career Accelerators.
          </p>
        </div>

        {/* Mobile Tabs */}
        <div className="flex justify-center gap-6 mb-6 md:hidden">
          <button
            onClick={() => setActiveTab("IT")}
            className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded 
              ${activeTab === "IT"
                ? "text-green-800 bg-gradient-to-b from-green-100 to-green-300 shadow-sm"
                : "text-gray-600 "
              }`}
          >
            ⌘ IT Courses
          </button>
          <button
            onClick={() => setActiveTab("Non-IT")}
            className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded 
              ${activeTab === "Non-IT"
                ? "text-green-800 bg-gradient-to-b from-green-100 to-green-300 shadow-sm"
                : "text-gray-600"
              }`}
          >
            ⌘ Non IT Courses
          </button>
        </div>
        

        {/* Desktop Tabs */}
        <div className="hidden md:flex justify-center gap-12 mb-6">
          <button
            onClick={() => setActiveTab("IT")}
            className={`text-sm md:text-base font-semibold pr-40 ${activeTab === "IT" ? "text-gray-900" : "text-gray-400 hover:text-gray-800"
              }`}
          >
            💻 IT Courses
          </button>
          <button
            onClick={() => setActiveTab("Non-IT")}
            className={`text-sm md:text-base font-semibold ${activeTab === "Non-IT" ? "text-gray-900" : "text-gray-400 hover:text-gray-800"
              }`}
          >
            📚 Non - IT Courses
          </button>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-400 w-3/4 mb-14 ml-36 hidden md:block"></div>

        {/* Mobile View: Horizontal Scroll */}
        <div className="md:hidden overflow-x-auto scrollbar-hide px-4">
          <div className="flex gap-4 w-max mt-8">
            {coursesToDisplay.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>

        {/* Desktop View: 3x3 grid */}
        <div className="hidden md:block justify-items-center">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-8 mb-8 justify-items-center"
            >
              {coursesToDisplay.slice(row * 3, row * 3 + 3).map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className="mt-12 text-center">
          <Link
            href="/all-course"
            className="px-6 py-2 border border-green-600 text-green-600 rounded hover:bg-green-50 transition text-sm font-semibold inline-block"
          >
            View Courses
          </Link>

        </div>
      </div>
    </section>
  );
};

export default CareerAccelerator;

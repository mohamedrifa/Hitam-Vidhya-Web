import React from "react";
import { motion } from "framer-motion";

const sectionVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const imageVariant = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 1, ease: "easeOut" } },
};

const BlogCareer = () => {
  return (
    <div className="bg-white px-4 md:px-12 space-y-24 max-w-7xl mx-auto">
      {/* Section 1 (Text slides from LEFT) */}
      <motion.div
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="grid md:grid-cols-2 gap-10 items-center"
      >
        <motion.img
          src="/Blog-banner-1.png"
          alt="Team Discussion"
          className="rounded-xl shadow-md w-full max-w-md mx-auto"
          variants={imageVariant}
        />
        <motion.div
          variants={{
            hidden: { opacity: 0, x: -30 },
            visible: { opacity: 1, x: 0, transition: { duration: 1, ease: "easeOut" } },
          }}
          className="text-center md:text-left"
        >
          <h2 className="text-2xl font-bold mb-4">
            What Does A Career In Web Design Involve?
          </h2>
          <p className="text-gray-600 text-base leading-relaxed text-justify">
            It's about building meaningful customer relationships, enhancing your brand reputation,
            and supporting sustainable growth in a digital-first world. Embrace digital marketing to
            elevate your business and stay ahead in the competitive landscape. This data-driven
            approach helps refine strategies to stay aligned with evolving consumer behavior and
            market trends.
          </p>
        </motion.div>
      </motion.div>

      {/* Section 2 (Text slides from RIGHT) */}
      <motion.div
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="grid md:grid-cols-2 gap-10 items-center"
      >
        <motion.div
          variants={{
            hidden: { opacity: 0, x: 30 },
            visible: { opacity: 1, x: 0, transition: { duration: 1, ease: "easeOut" } },
          }}
          className="text-center md:text-left order-2 md:order-1"
        >
          <h2 className="text-2xl font-bold mb-4">
            Full-Stack, Back-End, And Front-End Web Development
          </h2>
          <p className="text-gray-600 text-base leading-relaxed text-justify">
            The U.S. Bureau of Labor Statistics (BLS) Occupational Outlook Handbook tends to group web developers
            and digital designers into one category. However, they define them separately, stating that web developers
            create and maintain websites and are responsible for the technical aspects including performance and capacity.
            Web or digital designers, on the other hand, are responsible for the look and functionality of websites and interfaces.
            They develop, create, and test the layout, functions, and navigation for usability. Web developers can focus
            on the back-end, front-end, or full-stack development, and typically utilize a range of programming languages,
            libraries, and frameworks to do so. Web designers may work more closely with front-end engineers to establish the
            user-end functionality and appearance of a site.
          </p>
        </motion.div>
        <motion.img
          src="/Blog-banner-2.png"
          alt="Video Call"
          className="rounded-xl shadow-md w-full max-w-md mx-auto order-1 md:order-2"
          variants={imageVariant}
        />
      </motion.div>

      {/* Section 3 (Text slides from LEFT again) */}
      <motion.div
        variants={sectionVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="grid md:grid-cols-2 gap-10 items-center"
      >
        <motion.img
          src="/Blog-banner-3.png"
          alt="Classroom Training"
          className="rounded-xl shadow-md w-full max-w-md mx-auto"
          variants={imageVariant}
        />
        <motion.div
          variants={{
            hidden: { opacity: 0, x: -30 },
            visible: { opacity: 1, x: 0, transition: { duration: 1, ease: "easeOut" } },
          }}
          className="text-center md:text-left"
        >
          <h2 className="text-2xl font-bold mb-4">
            Are Web Designers In Demand In 2022?
          </h2>
          <p className="text-gray-600 text-base leading-relaxed text-justify">
            In our ever-increasingly digital environment, there is a constant need for websites—and therefore
            for web designers and developers. With 1.7 billion websites in existence as of January 2020, the demand
            for web developers is only expected to rise. Web designers with significant coding experience are typically
            in higher demand, and can usually expect a higher salary. Like all jobs, there are likely to be a range
            of opportunities, some of which are better paid than others. But certain skill sets are basic to web design,
            most of which are key to how to become a web designer in 2022.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default BlogCareer;

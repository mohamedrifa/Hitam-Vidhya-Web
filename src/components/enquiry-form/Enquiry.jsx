import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const EnquiryForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    category: "",
    course: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);

    // Simulate API delay
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setShowOverlay(true);
      setFormData({
        name: "",
        email: "",
        mobile: "",
        category: "",
        course: "",
      });

      // Redirect after 3 seconds
      setTimeout(() => {
        setShowOverlay(false);
        navigate("/"); // Redirect to homepage
      }, 3000);
    }, 2000); // 2 seconds delay
  };

  const itCourses = ["Web Development", "Data Science", "Cyber Security"];
  const nonItCourses = ["UI/UX Design", "Digital Marketing"];

  return (
    <>
      {/* Overlay */}
      {showOverlay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 transition-opacity duration-500">
          <div className="bg-white rounded-xl p-8 shadow-lg text-center space-y-4">
            <h2 className="text-2xl font-bold text-green-700">Thank You!</h2>
            <p className="text-gray-700 font-medium">
              Our team will contact you soon...
            </p>
            <p className="text-sm text-gray-500 animate-pulse">
              Redirecting in 3 seconds...
            </p>
          </div>
        </div>
      )}

      {/* Form */}
      <div className="flex items-center justify-center bg-gradient-to-b mb-10">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-3xl p-8 text-center"
        >
          <button
            type="button"
            className="px-4 py-1 mb-4 text-xs tracking-widest border rounded-full"
          >
            ENQUIRY
          </button>
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Fees To Upskill Your Career
          </h1>

          <div className="space-y-4 text-left">
            {/* Name */}
            <label className="block text-sm">Name</label>
            <input
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              className="w-full px-4 py-2 rounded-full bg-yellow-100 text-green-700 focus:outline-none placeholder:text-green-700"
            />

            {/* Email */}
            <label className="block text-sm">Email</label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your mail"
              className="w-full px-4 py-2 rounded-full bg-yellow-100 text-green-700 focus:outline-none placeholder:text-green-700"
            />

            {/* Mobile */}
            <label className="block text-sm">Mobile number</label>
            <input
              name="mobile"
              type="tel"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="+91 0000000000"
              className="w-full px-4 py-2 rounded-full bg-yellow-100 text-green-700 focus:outline-none placeholder:text-green-700"
            />

            {/* Category */}
            <label className="block text-sm">What do you like?</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2 font-semibold rounded-full bg-yellow-100 text-green-700 focus:outline-none appearance-none pr-10"
            >
              <option className="bg-white" value="">
                Select category
              </option>
              <option className="bg-white" value="IT">
                IT
              </option>
              <option className="bg-white" value="Non-IT">
                Non-IT
              </option>
            </select>

            {/* Courses */}
            {formData.category && (
              <>
                <label className="block text-sm mt-2">Course</label>
                <div className="relative">
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full px-4 py-2 font-semibold rounded-full bg-yellow-100 text-green-700 focus:outline-none appearance-none pr-10"
                  >
                    <option className="bg-white" value="">
                      Select a course
                    </option>
                    {(formData.category === "IT"
                      ? itCourses
                      : nonItCourses
                    ).map((course) => (
                      <option key={course} className="bg-white" value={course}>
                        {course}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-5 flex items-center text-green-700">
                    ▼
                  </div>
                </div>
              </>
            )}
          </div>

          <button
            type="submit"
            className={`mt-6 w-full py-2 rounded-full text-white font-medium ${
              loading
                ? "bg-green-500 cursor-wait"
                : "bg-green-700 hover:bg-green-800"
            }`}
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <span className="animate-pulse">● ● ●</span>
              </span>
            ) : (
              "Submit"
            )}
          </button>

          {/* Submitted Message */}
          {submitted && !showOverlay && (
            <p className="mt-4 text-green-700 text-sm font-semibold size-36">
              ✅ Your enquiry has been submitted successfully!
            </p>
          )}

          {!showOverlay && (
            <p className="mt-4 text-sm text-green-700">
              Our team will contact you soon.
            </p>
          )}
        </form>
      </div>
    </>
  );
};

export default EnquiryForm;

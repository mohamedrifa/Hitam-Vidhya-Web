import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EnquiryFrame = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    courseId: "",
    date: "",
    comments: "",
    courseName:""
  });

  const [course, setCourse] = useState(null);
  const [emailError, setEmailError] = useState("");
  const [mobileError, setMobileError] = useState("");
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessOverlay, setShowSuccessOverlay] = useState(false);
  const [countdown, setCountdown] = useState(5);

  // ✅ Fetch course data once id is available
  useEffect(() => {
    if (!id) return;

    const fetchData = async () => {
      try {
        console.log("Fetching course for id:", id);
        const API_URL = import.meta.env.VITE_API_URL;
        const response = await axios.get(`${API_URL}/courses/${id}`);
        setCourse(response.data);
        console.log("Course fetched:", response.data);
      } catch (err) {
        console.error("Error fetching course:", err);
      }
    };

    fetchData();
  }, [id]);

  // ✅ Countdown for redirect after submission
  useEffect(() => {
    let timer;
    if (showSuccessOverlay && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (showSuccessOverlay && countdown === 0) {
      navigate('/');
    }
    return () => clearTimeout(timer);
  }, [showSuccessOverlay, countdown, navigate]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    if (e.target.name === "email") setEmailError("");
    if (e.target.name === "mobile") setMobileError("");
  };

  const validateEmail = () => {
    if (
      formData.email &&
      !/^[\w.+-]+@gmail\.com$/.test(formData.email.trim())
    ) {
      setEmailError("Please enter a valid Gmail address.");
      return false;
    }
    return true;
  };

  const validateMobile = () => {
    const mobile = formData.mobile.trim();
    if (mobile.length !== 10 || !/^[6-9]/.test(mobile)) {
      setMobileError("Please enter a valid 10-digit Indian mobile number.");
      return false;
    }
    return true;
  };

  const createEnquiryObject = () => ({
    siteName: "HITAM VIDHYA",
    name: formData.name,
    email: formData.email,
    subjectToTeam: `New Course Enquiry – ${course?.name}`,
    messageToTeam: `
📩 New enquiry received from the website:

👤 Name: ${formData.name}
📧 Email: ${formData.email}
📞 Mobile: ${formData.mobile}
🏷️ Category: ${course?.category}
🎓 Course Interested: ${course?.name}
🗓️ Preferred date of Join: ${formData.date}
    `.trim(),
    subjectToApplicant: `Thank you for your enquiry about ${course?.name}`,
    messageToApplicant: `
Hello ${formData.name},

Thank you for reaching out to HITAM Vidhya!

We’ve received your enquiry regarding the course **${course?.name?.toUpperCase()}**. Our admissions team will contact you shortly.

Summary:
- 📞 Mobile: ${formData.mobile}
- 🏷️ Category: ${course?.category}
- 🎓 Course: ${course?.name}
- 🗓️ Preferred Date: ${formData.date}

Warm regards,  
HITAM Vidhya Admissions Team  
📧 info@hitamvidhya.com
    `.trim(),
  });

  const saveToBD = async (data) => {
    const API_URL = import.meta.env.VITE_API_URL;
    await axios.post(`${API_URL}/enquiries`, data);
  };

  const sendEmail = async () => {
    try {
      const response = await axios.post(
        import.meta.env.VITE_NODEMAILER_API || "https://email.hitamgroups.com/send-email",
        createEnquiryObject()
      );
      setStatus(response.data.success ? "" : "Submission failed. Please try again.");
    } catch (error) {
      console.error("Email Error:", error);
      setStatus("⚠️ Error while submitting the form.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateEmail() || !validateMobile()) return;

    setIsLoading(true);
    setStatus("");

    try {
      await saveToBD({ ...formData, courseId: id ,courseName:course?.name});
      await sendEmail();
      setShowSuccessOverlay(true);
      setCountdown(5);
    } catch (err) {
      console.error("Submission Error:", err);
      setStatus("⚠️ Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleHomeClick = () => navigate('/');

 

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-semibold">
        ⏳ Loading course details...
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center bg-gradient-to-b min-h-screen py-20">
      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-5xl p-8 text-center border md:border-black border-transparent bg-white bg-opacity-90 rounded-lg md:shadow-lg pr-6 pl-6 md:pr-44 md:pl-44 overflow-hidden"
      >
        <img
          src="/enquiry-animate/Gradients.png"
          alt="Decoration Top Left"
          className="hidden md:block absolute top-[-220px] left-[-220px] w-[450px] animate-spin-slow opacity-70 pointer-events-none"
        />
        <img
          src="/enquiry-animate/Gradients.png"
          alt="Decoration Bottom Right"
          className="hidden md:block absolute bottom-[-220px] right-[-220px] w-[450px] animate-spin-slow opacity-70 pointer-events-none"
        />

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
          <label className="block text-sm">Name</label>
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            required
            className="w-full px-4 py-2 rounded-full bg-yellow-100 text-green-700 focus:outline-none placeholder:text-green-700"
          />

          <label className="block text-sm">Email</label>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={validateEmail}
            placeholder="Enter Your Email"
            required
            className="w-full px-4 py-2 rounded-full bg-yellow-100 text-green-700 focus:outline-none placeholder:text-green-700"
          />
          {emailError && (
            <p className="text-red-500 font-semibold text-sm mt-1">{emailError}</p>
          )}

          <label className="block text-sm">Mobile number</label>
          <input
            name="mobile"
            type="tel"
            value={formData.mobile}
            onChange={(e) => {
              const input = e.target.value;
              if (/^\d{0,10}$/.test(input)) {
                setFormData({ ...formData, mobile: input });
              }
            }}
            onBlur={validateMobile}
            placeholder="+91 0000000000"
            maxLength={10}
            required
            className="w-full px-4 py-2 rounded-full bg-yellow-100 text-green-700 focus:outline-none placeholder:text-green-700"
          />
          {mobileError && (
            <p className="text-red-500 font-semibold text-sm mt-1">{mobileError}</p>
          )}

          <label className="block text-sm">Enrolled Course Category</label>
          <input
            name="category"
            type="text"
            value={course?.category}
            required
            readOnly
            className="w-full px-4 py-2 font-semibold rounded-full bg-yellow-100 text-green-700 focus:outline-none placeholder:text-green-700"
          />

          <label className="block text-sm">You're interested in</label>
          <input
            name="course"
            type="text"
            value={course?.name}
       
            required
            readOnly
            className="w-full px-4 py-2 font-semibold rounded-full bg-yellow-100 text-green-700 focus:outline-none placeholder:text-green-700"
          />

          <label className="block text-sm">When can we contact you?</label>
          <input
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
            min={new Date().toISOString().split("T")[0]}
            required
            className="w-full px-4 py-2 rounded-full bg-yellow-100 text-green-700 focus:outline-none placeholder:text-green-700"
          />

          <label className="block text-sm">Anything Else to Say</label>
          <input
            name="comments"
            type="text"
            value={formData.comments}
            onChange={handleChange}
            placeholder="Anything Else to Say"
            required
            className="w-full px-4 py-2 rounded-full bg-yellow-100 text-green-700 focus:outline-none placeholder:text-green-700"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="mt-6 w-full py-2 rounded-full bg-green-700 text-white font-medium hover:bg-green-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Submitting...
            </>
          ) : (
            'Submit'
          )}
        </button>

        {status && <p className="mt-4 text-sm text-green-700">{status}</p>}

        <p className="mt-2 text-sm text-green-700">
          Submit this form — our team will contact you soon.
        </p>
      </form>

      {showSuccessOverlay && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 text-center">
            <div className="mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h2>
              <p className="text-gray-600 mb-4">Our team will contact you soon.</p>
              <p className="text-sm text-gray-500 mb-6">
                Redirecting to home in {countdown} seconds...
              </p>
            </div>
            <button
              onClick={handleHomeClick}
              className="flex items-center justify-center mx-auto px-4 py-2 bg-green-700 text-white rounded-full hover:bg-green-800 transition-colors"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
              </svg>
              Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnquiryFrame;

import React, { useState, useEffect } from "react";
import { db } from "../../../../firebase";
import { ref, set } from "firebase/database";
import axios from "axios";
import enquiryData from "../../utils/allCardsData.json";
import { useParams } from "react-router-dom";

const EnquiryFrame = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    category: "",
    course: "",
    date: "",
  });

  const [emailError, setEmailError] = useState("");
  const [mobileError, setMobileError] = useState("");
  const [status, setStatus] = useState("");
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      const courseName = decodeURIComponent(id).toLowerCase();
      const selectedIT = enquiryData.IT.find(
        (item) => item.name.toLowerCase() === courseName
      );
      const selectedNonIT = enquiryData.nonIT.find(
        (item) => item.name.toLowerCase() === courseName
      );
      const selected = selectedIT || selectedNonIT;
      if (selected) {
        setFormData((prev) => ({
          ...prev,
          course: selected.title || selected.name || courseName,
          category: selectedIT ? "IT" : "Non-IT",
        }));
      }
    }
  }, [id]);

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
      setEmailError("Please Enter valid Email");
      return false;
    }
    setEmailError("");
    return true;
  };

  const validateMobile = () => {
    const mobile = formData.mobile.trim();
    if (mobile.length !== 10) {
      setMobileError("Please Mobile number must be  10 digits.");
      return false;
    }
    if (!/^[6-9]/.test(mobile)) {
      setMobileError("Enter valid Mobile Number");
      return false;
    }
    setMobileError("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isEmailValid = validateEmail();
    const isMobileValid = validateMobile();

    if (!isEmailValid || !isMobileValid) {
      return;
    }

    const formattedTime = Date.now();
    const userRef = ref(db, "enquiries/" + formattedTime);
    await set(userRef, formData);

    const enquiryobj = {
      siteName: "HITAM VIDHYA",
      name: formData.name,
      email: formData.email,
      subjectToTeam: `New Course Enquiry – ${formData.course}`,
      messageToTeam: `
📩 New enquiry received from the website:

👤 Name: ${formData.name}
📧 Email: ${formData.email}
📞 Mobile: ${formData.mobile}
🏷️ Category: ${formData.category}
🎓 Course Interested: ${formData.course}
🗓️ Preferred date of Join: ${formData.date}

Please follow up as soon as possible.
      `.trim(),
      subjectToApplicant: `Thank you for your enquiry about ${formData.course}`,
      messageToApplicant: `
Hi ${formData.name},

Thank you for reaching out to HITAM Vidhya!

We’ve received your enquiry regarding the course **${formData.course}**. Our admissions team will contact you shortly with further details.

Here’s a summary of your submitted information:
- 📞 Mobile: ${formData.mobile}
- 🏷️ Category: ${formData.category}
- 🎓 Course: ${formData.course}
- 🗓️ Preferred date of Join: ${formData.date}

If you have any urgent questions, feel free to reply to this email or call us directly at +91-9876543210.

Warm regards,  
HITAM Vidhya Admissions Team  
📧 info@hitamvidhya.com
      `.trim(),
    };

    try {
      const response = await axios.post(
        "https://email.hitamgroups.com/send-email",
        enquiryobj
      );
      const result = response.data;

      if (result.success) {
        setStatus("✅ Email sent!");
      } else {
        setStatus("❌ Failed to send email.");
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus("⚠️ An error occurred while sending email.");
    }

    alert("Form submitted!");
  };

  return (
    <div className="flex items-center justify-center bg-gradient-to-b min-h-screen py-20">
      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-5xl p-8 text-center border md:border-black border-transparent bg-white bg-opacity-90 rounded-lg md:shadow-lg pr-6 pl-6 md:pr-44 md:pl-44 overflow-hidden"
      >
        {/* Spinning Gradient Background */}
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
            value={formData.category}
            onChange={handleChange}
            placeholder="Enter category (e.g., IT or Non-IT)"
            required
            readOnly
            className="w-full px-4 py-2 font-semibold rounded-full bg-yellow-100 text-green-700 focus:outline-none placeholder:text-green-700"
          />

          <label className="block text-sm">You're interested in</label>
          <input
            name="course"
            type="text"
            value={formData.course}
            onChange={handleChange}
            placeholder="Course name"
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
        </div>

        <button
          type="submit"
          className="mt-6 w-full py-2 rounded-full bg-green-700 text-white font-medium hover:bg-green-800"
        >
          Submit
        </button>

        {status && <p className="mt-4 text-sm text-green-700">{status}</p>}

        <p className="mt-2 text-sm text-green-700">
          Submit this form — our team will contact you soon.
        </p>
      </form>
    </div>
  );
};

export default EnquiryFrame;
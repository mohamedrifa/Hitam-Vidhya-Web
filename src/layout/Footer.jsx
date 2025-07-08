import React, { useState } from "react";
import { FaInstagram, FaFacebook, FaLinkedin, FaYoutube } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { Link } from "react-router-dom";

function Footer() {
  const [email, setEmail] = useState("");
  const [placeholder, setPlaceholder] = useState("Enter your email to get the latest news...");
  const [isError, setIsError] = useState(false);

  const servicesData = [
    "Website Design & Development",
    "Mobile Development",
    "Digital Marketing",
    "UI / UX Development",
    "Software Development",
  ];

  const usefulLinksData = [
    { to: "/course", label: "Courses" },
    { to: "/about-us", label: "About Us" },
    { to: "/blog", label: "Blog" },
    { to: "/enquiry", label: "FAQ" },
  ];

  const moreLinksData = [
    { to: "/terms-&-conditions", label: "Privacy Policy" },
    { to: "/terms-&-conditions", label: "Cookies Policy" },
    { to: "/terms-&-conditions", label: "Terms of Use" },
  ];

  const socialLinksData = [
    { href: "https://www.instagram.com/hitamgroups/", icon: FaInstagram },
    { href: "https://www.facebook.com/profile.php?id=61565781115342", icon: FaFacebook },
    { href: "https://www.linkedin.com/company/hitamvidhya", icon: FaLinkedin },
    { href: "https://www.youtube.com/@hitam_groups", icon: FaYoutube },
  ];

  const handleSubscribe = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(email)) {
      setPlaceholder("Subscribed Successfully!");
      setIsError(false);
      setEmail("");
    } else {
      setPlaceholder("Please enter a valid email address.");
      setIsError(true);
      setEmail("");
    }
  };

  return (
    <footer className="text-sm text-white bg-[#048004] relative">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 px-4 md:px-10 py-4">
        {/* Logo */}
        <div className="bg-white rounded-br-[80px] md:rounded-br-[87px] rounded-tl-sm px-6 py-3 w-full sm:w-[80%] md:w-[450px] shadow-md flex items-center justify-center">
          <img src="/Hitam Vidhya.png" alt="Hitam Vidhya Logo" className="w-32 md:w-48 m-auto mt-6 md:mt-10" />
        </div>

        {/* Desktop Subscription */}
        <div className="hidden md:flex items-center gap-2">
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-lg">
              <HiOutlineMail />
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={placeholder}
              className={`pl-10 pr-4 h-[40px] rounded-full text-sm text-black bg-white w-80 ${
                isError ? "placeholder-red-500" : "placeholder-yellow-400"
              }`}
            />
          </div>
          <button
            onClick={handleSubscribe}
            className="h-[40px] rounded-full bg-white text-yellow-400 px-6 font-semibold hover:bg-yellow-100 transition"
          >
            Subscribe
          </button>
        </div>

        {/* Mobile Tagline */}
        <div className="md:hidden w-full text-center mt-2">
          <p className="font-bold text-sm leading-snug">
            Keep learning. Keep growing. <br />
            Hitam got your back!
          </p>
        </div>
      </div>

      {/* Desktop Tagline */}
      <div className="hidden md:block px-6 pt-4">
        <p className="font-bold text-lg leading-snug">
          Keep learning. Keep growing. <br />
          Hitam got your back!
        </p>
      </div>

      {/* Mobile Subscription */}
      <div className="md:hidden mt-6 px-4 flex flex-col sm:flex-row items-center gap-2">
        <div className="relative w-full">
          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-[14px]">
            <HiOutlineMail />
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder}
            className={`pl-8 h-[40px] rounded-full text-sm text-black bg-white w-full ${
              isError ? "placeholder-red-500" : "placeholder-green-600"
            }`}
          />
        </div>
        <button
          onClick={handleSubscribe}
          className="h-[40px] rounded-full bg-white text-yellow-400 px-6 font-semibold text-sm hover:bg-yellow-100 transition"
        >
          Subscribe
        </button>
      </div>

      {/* Footer Links */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 px-6 py-8 md:ml-[450px]">
        <div>
          <h4 className="font-bold mb-4 text-[16px] md:text-[18px]">We Provide</h4>
          <ul className="space-y-2 text-[14px]">
            {servicesData.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4 text-[16px] md:text-[18px]">USEFUL LINKS</h4>
          <ul className="space-y-2 text-[14px]">
            {usefulLinksData.map((link, i) => (
              <li key={i}>
                <Link to={link.to} className="hover:text-yellow-500 block w-full">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4 text-[16px] md:text-[18px]">More</h4>
          <ul className="space-y-2 text-[14px]">
            {moreLinksData.map((link, i) => (
              <li key={i}>
                <Link to={link.to} className="hover:text-yellow-500 block w-full">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h4 className="font-bold mb-4 text-[16px] md:text-[18px]">CONTACTS</h4>
          <p className="mb-4 text-[14px] leading-tight">
            Address (India): <br />
            <a
              href="https://maps.app.goo.gl/EYmUk7a3ZhXx3tYT8"
              target="_blank"
              rel="noopener noreferrer"
            >
              5, Ragaswamy Apartment, Bhavani Nagar, <br />
              MGR Main Road, Ayyapakkam, Chennai, <br />
              Tamil Nadu – 600077
            </a>
          </p>
          <p className="mb-4 text-[14px]">
            Email: <br />
            <a href="mailto:info@hitamvidhya.com" className="underline">
              info@hitamvidhya.com
            </a>
          </p>

          {/* Desktop Social Icons */}
          <div className="hidden md:flex gap-4 mt-4">
            {socialLinksData.map((social, i) => {
              const Icon = social.icon;
              return (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-green-700 p-2 rounded-full hover:scale-110 transition"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Social Icons */}
      <div className="md:hidden flex justify-center gap-4 mt-4">
        {socialLinksData.map((social, i) => {
          const Icon = social.icon;
          return (
            <a
              key={i}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-green-700 p-2 rounded-full hover:scale-110 transition"
            >
              <Icon />
            </a>
          );
        })}
      </div>

      {/* Divider */}
      <div className="flex justify-center py-4">
        <img src="/Line 5.png" alt="Divider" className="h-auto max-w-[90%]" />
      </div>

      {/* Bottom Note */}
      <div className="text-center text-white text-sm pb-4">
        All Rights Reserved 2024 | HitamVidhya.
      </div>
    </footer>
  );
}

export default Footer;

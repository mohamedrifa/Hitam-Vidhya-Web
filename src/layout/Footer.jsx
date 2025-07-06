import React, { useState } from "react";
import { FaInstagram, FaFacebook, FaLinkedin, FaYoutube } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { Link } from "react-router-dom";

function Footer() {
  const [email, setEmail] = useState("");
  const [placeholder, setPlaceholder] = useState("Enter your email to get the latest news...");
  const [isError, setIsError] = useState(false);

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
      {/* ======== Desktop Layout ======== */}
      <div className="hidden md:block">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="bg-white rounded-br-[87px] h-[150px] rounded-tl-sm px-6 py-3 w-[450px] shadow-md">
            <img src="/Hitam Vidhya.png" alt="Hitam Vidhya Logo" className="w-48 m-auto mt-12" />
          </div>

          <div className="flex items-center gap-2 mr-32">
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
        </div>

        <div className="px-24 pt-6 pb-4">
          <p className="font-bold text-lg leading-snug">
            Keep learning. Keep growing. <br /> Hitam got your back!
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-2 px- pb-8 ml-[450px]">
          <div>
            <h4 className="font-bold mb-4 text-[18px]">We Provide</h4>
            <ul className="space-y-2 text-[14px]">
              <li>Website Design & Development</li>
              <li>Mobile Development</li>
              <li>Digital Marketing</li>
              <li>UI / UX Development</li>
              <li>Software Development</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-[18px]">USEFULL LINKS</h4>
            <ul className="space-y-2 text-[14px]">
              <li><Link to="/course" className="block w-full hover:text-yellow-500">Courses</Link></li>
              <li><Link to="/about-us" className="block w-full hover:text-yellow-500">About Us</Link></li>
              <li><Link to="/blog" className="block w-full hover:text-yellow-500">Blog</Link></li>
              <li><Link to="/enquiry" className="block w-full hover:text-yellow-500">FAQ</Link></li>

            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-[18px]">More</h4>
            <ul className="space-y-2 text-[14px]">
              <li><Link to="/terms-&-conditions" className="block w-full hover:text-yellow-500">Privacy Policy</Link></li>
              <li><Link to="/terms-&-conditions" className="block w-full hover:text-yellow-500">Cookies Policy</Link></li>
              <li><Link to="/terms-&-conditions" className="block w-full hover:text-yellow-500">Terms of Use</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-bold mb-4 text-[18px]">CONTACTS</h4>
            <p className="mb-8 leading-tight text-[14px]">
              Address (India): <br />
              <a href="https://maps.app.goo.gl/EYmUk7a3ZhXx3tYT8" target="_blank" rel="noopener noreferrer">
                5, Ragaswamy Apartment, Bhavani Nagar, <br />
                MGR Main Road, Ayyapakkam, Chennai, <br />
                Tamil Nadu – 600077
              </a>
            </p>
            <p className="mb-4 text-[14px]">
              Email: <br />
              <a href="mailto:info@hitamvidhya.com" className=" text-white ">
                info@hitamvidhya.com
              </a>
            </p>
            <div className="flex gap-4 text-[14px]">
              <a href="https://www.instagram.com/hitamgroups/" target="_blank" rel="noopener noreferrer" className="bg-white text-green-700 p-2 rounded-full hover:scale-110 transition"><FaInstagram /></a>
              <a href="https://www.facebook.com/profile.php?id=61565781115342" target="_blank" rel="noopener noreferrer" className="bg-white text-green-700 p-2 rounded-full hover:scale-110 transition"><FaFacebook /></a>
              <a href="https://www.linkedin.com/company/hitamvidhya" target="_blank" rel="noopener noreferrer" className="bg-white text-green-700 p-2 rounded-full hover:scale-110 transition"><FaLinkedin /></a>
              <a href="https://www.youtube.com/@hitam_groups" target="_blank" rel="noopener noreferrer" className="bg-white text-green-700 p-2 rounded-full hover:scale-110 transition"><FaYoutube /></a>
            </div>
          </div>
        </div>
      </div>

      {/* ======== Mobile Layout ======== */}
      <div className="md:hidden w-full pt-0">
        <div className="flex w-full p-0 m-0">
          <div className="bg-white rounded-br-[80px] w-[50%] h-[110px] flex items-center justify-center">
            <img src="/Hitam Vidhya.png" alt="Hitam Vidhya Logo" className="w-32 m-auto mt-10" />
          </div>
          <div className="flex-1 flex items-center justify-center px-2">
            <p className="font-bold text-sm leading-snug text-right">
              Keep learning. Keep growing. <br />
              Hitam got your back!
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-2 items-center px-4">
          <div className="relative w-full sm:w-[85%]">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-[14px]">
              <HiOutlineMail />
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={placeholder}
              className={`pl-8 h-[40px] rounded-full text-sm text-black bg-white w-[60%] text-[9px] ${
                isError ? "placeholder-red-500" : "placeholder-green-600"
              }`}
            />
            <button
              onClick={handleSubscribe}
              className="h-[40px] rounded-full bg-white text-yellow-400 px-6 font-semibold text-[10px] hover:bg-yellow-100 transition sm:w-auto ml-3"
            >
              Subscribe
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mt-8 px-4">
          <div>
            <h4 className="font-bold mb-4 text-[16px]">We Provide</h4>
            <ul className="space-y-2 text-[14px]">
              <li>Website Design & Development</li>
              <li>Mobile Development</li>
              <li>Digital Marketing</li>
              <li>UI / UX Development</li>
              <li>Software Development</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-[16px]">USEFULL LINKS</h4>
            <ul className="space-y-2 text-[14px]">
              <li><Link to="/terms-&-conditions" className="block w-full hover:text-yellow-500">Privacy Policy</Link></li>
              <li><Link to="/terms-&-conditions" className="block w-full hover:text-yellow-500">Cookies Policy</Link></li>
              <li><Link to="/terms-&-conditions" className="block w-full hover:text-yellow-500">Terms of Use</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-[16px]">More</h4>
            <ul className="space-y-2 text-[14px]">
              <li><a href="/Terms-&-Conditions" className="block w-full hover:text-yellow-300">Privacy Policy</a></li>
              <li><a href="/Terms-&-Conditions" className="block w-full hover:text-yellow-300">Cookies Policy</a></li>
              <li><a href="/Terms-&-Conditions" className="block w-full hover:text-yellow-300">Terms of Use</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-[16px]">CONTACTS</h4>
            <p className="mb-4 text-[14px]">
              Address (India): <br />
              <a href="https://maps.app.goo.gl/EYmUk7a3ZhXx3tYT8" target="_blank" rel="noopener noreferrer">
                5, Ragaswamy Apartment, Bhavani Nagar, <br />
                MGR Main Road, Ayyapakkam, Chennai, <br />
                Tamil Nadu – 600077
              </a>
            </p>
            <p className="mb-4 text-[14px]">
              Email: <br />
              <a href="mailto:info@hitamvidhya.com" className="text-white underline">
                info@hitamvidhya.com
              </a>
            </p>
          </div>
        </div>

        <div className="flex justify-center gap-4 mt-6 mb-3">
          <div className="flex gap-4 text-[14px]">
            <a href="https://www.instagram.com/hitamgroups/" target="_blank" rel="noopener noreferrer" className="bg-white text-green-700 p-2 rounded-full hover:scale-110 transition"><FaInstagram /></a>
            <a href="https://www.facebook.com/profile.php?id=61565781115342" target="_blank" rel="noopener noreferrer" className="bg-white text-green-700 p-2 rounded-full hover:scale-110 transition"><FaFacebook /></a>
            <a href="https://www.linkedin.com/company/hitamvidhya" target="_blank" rel="noopener noreferrer" className="bg-white text-green-700 p-2 rounded-full hover:scale-110 transition"><FaLinkedin /></a>
            <a href="https://www.youtube.com/@hitam_groups" target="_blank" rel="noopener noreferrer" className="bg-white text-green-700 p-2 rounded-full hover:scale-110 transition"><FaYoutube /></a>
          </div>
        </div>
      </div>

      <div className="flex justify-center py-4">
        <img src="/Line 5.png" alt="Divider" className="h-auto" />
      </div>

      <div className="text-center text-white text-sm pb-4">
        All Rights Reserved 2024 | HitamVidhya.
      </div>
    </footer>
  );
}

export default Footer;

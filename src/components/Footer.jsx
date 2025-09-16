import React from "react";
import { FaInstagram, FaLinkedinIn, FaTwitter, FaYoutube } from "react-icons/fa";

import footerLogo3 from "../assets/footerLogo3.png";

const Footer = () => {
  return (
    <>
      <footer className="footer flex flex-col lg:flex-row bg-black lg:justify-between px-6 py-10 lg:p-12">
        {/* Left Section */}
        <div className="flex flex-col">
          <img src={footerLogo3} alt="Logo" className="w-40 h-auto" />
          <h1 className="text-white text-2xl font-semibold mt-5">
            NextGen Academy
          </h1>
          <p className="text-gray-400 text-sm mt-2">
            Empowering Learners. Building Futures.
          </p>
          <div className="flex items-center gap-3 mt-8">
            <span className="footer-icon text-white text-xl hover:text-pink-500 transition">
              <FaInstagram />
            </span>
            <span className="footer-icon text-white text-xl hover:text-blue-500 transition">
              <FaLinkedinIn />
            </span>
            <span className="footer-icon text-white text-xl hover:text-sky-400 transition">
              <FaTwitter />
            </span>
            <span className="footer-icon text-white text-xl hover:text-red-500 transition">
              <FaYoutube />
            </span>
          </div>
          <button className="mr-auto mt-6 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm px-5 py-2 rounded-md shadow-md hover:scale-105 transition">
            Contact Us
          </button>
        </div>

        {/* Right Section */}
        <div className="grid mt-12 lg:mt-0 grid-cols-2 gap-10">
          <ul className="text-white">
            <h1 className="mb-4 text-lg font-semibold">Quick Links</h1>
            <li className="mb-3 text-sm hover:text-cyan-400 cursor-pointer">Home</li>
            <li className="mb-3 text-sm hover:text-cyan-400 cursor-pointer">Contact Us</li>
            <li className="mb-3 text-sm hover:text-cyan-400 cursor-pointer">Features</li>
          </ul>
          <ul className="text-white">
            <h1 className="mb-4 text-lg font-semibold">Support</h1>
            <li className="mb-3 text-sm hover:text-cyan-400 cursor-pointer">Help Center</li>
            <li className="mb-3 text-sm hover:text-cyan-400 cursor-pointer">FAQs</li>
            <li className="mb-3 text-sm hover:text-cyan-400 cursor-pointer">Terms & Conditions</li>
            <li className="mb-3 text-sm hover:text-cyan-400 cursor-pointer">Privacy Policy</li>
          </ul>
        </div>
      </footer>
    </>
  );
};

export default Footer;

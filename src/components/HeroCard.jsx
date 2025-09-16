import React from "react";
import { BsStars } from "react-icons/bs";
import { FaBullhorn } from "react-icons/fa";
import "./index.css";

const HeroCard = () => {
  return (
    <>
      {/* Desktop / Large Screens */}
      <section className="hidden lg:flex justify-between items-center mx-4 lg:mx-12 my-10 p-6 rounded-xl 
        bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white shadow-2xl border border-gray-700">
        
        {/* Left side */}
        <div className="py-8 pl-6">
          <div className="flex items-center">
            <h2 className="text-sm uppercase tracking-wide text-cyan-300">
              Exclusive Launch Deal
            </h2>
            <BsStars className="h-6 w-6 ml-2 text-yellow-400" />
          </div>
          <button className="tracking-wider font-semibold text-sm px-5 py-2 mt-3 rounded-lg 
            bg-gradient-to-r from-cyan-500 to-blue-500 shadow-lg hover:scale-105 transition">
            GET STARTED
          </button>
        </div>

        {/* Middle Content */}
        <div className="flex flex-col items-center text-center max-w-lg">
          <h1 className="text-3xl font-extrabold pb-3 bg-clip-text text-transparent 
            bg-gradient-to-r from-cyan-400 to-blue-500">
            Upgrade Your Skills with <span className="text-yellow-300">NextGen Academy</span>
          </h1>
          <p className="text-gray-300 text-sm lg:text-base pb-4">
            Become a job-ready software engineer with a structured learning path.
          </p>
          <h2 className="text-lg lg:text-xl font-semibold text-cyan-400 pb-3">
            Aptitude • DSA • Full Stack Development
          </h2>
          <ul className="flex flex-col lg:flex-row gap-3 lg:gap-6 text-gray-300 text-sm">
            <li>✔ Industry-level Aptitude & Problem Solving</li>
            <li>✔ Crack Coding Interviews with DSA</li>
            <li>✔ Build Scalable Apps using MERN</li>
          </ul>
          <h1 className="text-lg font-bold text-green-400 mt-4">
            New Batch Kicks Off: 20th April 2025
          </h1>
        </div>

        {/* Right Image with external link */}
        <div className="hidden lg:block">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3ORv0n4TFYvZLWg4BPvb2hADUROiIiy7dYw&s"
            alt="Learning Illustration"
            className="w-44 h-44 object-contain drop-shadow-lg rounded-lg"
          />
        </div>
      </section>

      {/* Mobile Devices */}
      <section className="flex flex-col lg:hidden px-4 py-6 rounded-lg 
        bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white">
        <h1 className="flex justify-center items-center text-lg font-semibold pb-2">
          Welcome, <span className="text-cyan-400 ml-1">Learner</span>
          <BsStars className="ml-2 text-yellow-400" />
        </h1>
        <p className="text-center text-sm text-gray-300 pb-5">
          Keep pushing forward — your next big achievement is near!
        </p>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3ORv0n4TFYvZLWg4BPvb2hADUROiIiy7dYw&s"
          alt="Learning Banner"
          className="rounded-lg shadow-md border border-gray-600"
        />
      </section>

      {/* Announcement Section */}
      <section className="flex items-start lg:items-center mx-4 lg:mx-12 my-6 px-4 lg:px-6 py-4 lg:py-8 
        bg-gradient-to-r from-[#1e293b] to-[#0f172a] text-white shadow-md rounded-xl border-l-8 border-cyan-500">
        <FaBullhorn className="text-cyan-400 h-14 w-14 lg:h-10 lg:w-10 mr-4" />
        <div>
          <h1 className="text-md lg:text-xl font-semibold">
            📢 Breaking Update
          </h1>
          <p className="pt-2 text-sm lg:text-base text-gray-300">
            Our <b>Advanced Python + AI Integration</b> course launches soon.
            Grab your <span className="text-green-400 font-semibold">Early Bird 30% discount</span> before seats fill up!
          </p>
        </div>
      </section>
    </>
  );
};

export default HeroCard;

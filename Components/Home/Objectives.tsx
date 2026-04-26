import React from "react";
import Image from "next/image";
import Picture from "../../public/Images/House-5.jpg";
import { FaHome, FaHandshake, FaCheckCircle, FaUsers } from "react-icons/fa";

const Objectives = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between gap-8 px-6 md:px-12 py-12">
      {/* Text Section */}
      <div className="flex-1 text-center md:text-left space-y-4">
        <h3 className="text-blue-900 font-semibold text-2xl md:text-3xl">
          Find Your Perfect Home in Nigeria—Fast, Safe, and Hassle-Free
        </h3>
        <h3 className="text-blue-900 font-semibold text-2xl md:text-3xl">
          From Cities to Campus: Listings Tailored for You
        </h3>
        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
          Whether you are a student, professional, or family, our platform brings
          thousands of verified houses, lodges, and shared rooms right to your fingertips.
          Explore, compare, and book with confidence—no stress, no surprises.
        </p>
        <ul className="flex flex-wrap gap-4 mt-4 justify-center md:justify-start">
          <li className="flex items-center gap-2 bg-blue-100 text-blue-900 px-3 py-1 rounded-lg font-medium hover:bg-blue-200 transition">
            <FaHome /> Verified Listings
          </li>
          <li className="flex items-center gap-2 bg-blue-100 text-blue-900 px-3 py-1 rounded-lg font-medium hover:bg-blue-200 transition">
            <FaHandshake /> Trusted Landlords
          </li>
          <li className="flex items-center gap-2 bg-blue-100 text-blue-900 px-3 py-1 rounded-lg font-medium hover:bg-blue-200 transition">
            <FaCheckCircle /> Easy Booking
          </li>
          <li className="flex items-center gap-2 bg-blue-100 text-blue-900 px-3 py-1 rounded-lg font-medium hover:bg-blue-200 transition">
            <FaUsers /> Community-Friendly Options
          </li>
        </ul>
      </div>

      {/* Image Section */}
      <div className="flex-1 w-full md:w-auto">
        <Image
          src={Picture}
          alt="Beautiful home"
          className="rounded-xl object-cover w-full h-full"
          priority
        />
      </div>
    </section>
  );
};

export default Objectives;
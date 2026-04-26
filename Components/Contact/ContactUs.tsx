"use client";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function ContactUs() {
  return (
    <div className="max-w-[1100px] mx-auto px-5 py-10 text-[#222] mb-6">

      {/* Title */}
      <h2 className="text-center text-[32px] text-[#160053] mb-2 font-semibold">
        Contact ARCE Housing Agency
      </h2>

      <p className="text-center text-[16px] text-gray-500 mb-10">
        We'd love to hear from you! Reach out anytime.
      </p>

      {/* Wrapper */}
      <div className="flex flex-wrap justify-center gap-10 md:gap-10">

        {/* Contact Info */}
        <div className="flex-1 min-w-[280px]">

          {/* Phone */}
          <div className="flex items-center gap-4 mb-6">
            <FaPhoneAlt className="text-[22px] text-[#160053]" />

            <div>
              <h4 className="text-[16px] text-[#160053] font-medium">
                Phone
              </h4>

              <p className="text-[14px] text-gray-700">
                +234 812 345 6789
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-center gap-4 mb-6">
            <FaEnvelope className="text-[22px] text-[#160053]" />

            <div>
              <h4 className="text-[16px] text-[#160053] font-medium">
                Email
              </h4>

              <p className="text-[14px] text-gray-700">
                support@arcehousing.com
              </p>
            </div>
          </div>

          {/* Office */}
          <div className="flex items-center gap-4 mb-6">
            <FaMapMarkerAlt className="text-[22px] text-[#160053]" />

            <div>
              <h4 className="text-[16px] text-[#160053] font-medium">
                Office
              </h4>

              <p className="text-[14px] text-gray-700">
                Enugu, Nigeria
              </p>
            </div>
          </div>

        </div>


        {/* Contact Form */}
        <form className="flex-1 min-w-[300px] flex flex-col gap-4">

          <input
            type="text"
            placeholder="Full Name"
            required
            className="p-[14px] px-[16px] border border-gray-300 rounded-md text-[15px] outline-none focus:border-2 focus:border-[#160053]"
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            className="p-[14px] px-[16px] border border-gray-300 rounded-md text-[15px] outline-none focus:border-2 focus:border-[#160053]"
          />

          <input
            type="text"
            placeholder="Phone Number (Optional)"
            className="p-[14px] px-[16px] border border-gray-300 rounded-md text-[15px] outline-none focus:border-2 focus:border-[#160053]"
          />

          <textarea
            placeholder="Your Message"
            required
            className="p-[14px] px-[16px] border border-gray-300 rounded-md text-[15px] min-h-[120px] outline-none resize-none focus:border-2 focus:border-[#160053]"
          />

          <button
            type="submit"
            className="bg-[#160053] text-white py-[14px] px-[16px] text-[16px] rounded-md hover:bg-[#29007e] transition"
          >
            Send Message
          </button>

        </form>

      </div>
    </div>
  );
}
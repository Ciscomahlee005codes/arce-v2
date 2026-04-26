"use client";

import {
  FaCheckCircle,
  FaMapMarkedAlt,
  FaMobileAlt,
  FaUserShield,
  FaHandshake,
} from "react-icons/fa";

export default function AboutPage() {
  return (
    <div className="bg-white">

      {/* HERO */}
      <section className="py-20 border-b">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About ARCE Housing Agency
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed">
            At <strong>ARCE Housing Agency</strong>, we're on a mission to
            redefine how people find and rent homes in Nigeria. Whether you're
            searching for a cozy lodge, a modern flat, or a spacious duplex,
            ARCE connects tenants with trusted landlords and agents — all in
            one smart platform.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            🎯 Our Mission
          </h2>

          <p className="text-gray-600 leading-relaxed mb-6">
            To simplify the housing experience through speed, transparency, and
            trust. We believe every Nigerian deserves a hassle-free journey to
            finding a home.
          </p>

          <div className="grid md:grid-cols-2 gap-4 text-gray-700">
            <p>✅ Eliminate stress from house hunting in Nigeria.</p>
            <p>✅ Create a secure platform for renting and leasing.</p>
            <p>✅ Promote transparency and fair pricing.</p>
            <p>✅ Empower landlords, agents, and tenants with tech tools.</p>
          </div>

        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            🔍 What We Do
          </h2>

          <p className="text-gray-600 leading-relaxed">
            We offer a growing list of verified properties across states,
            locations, and housing types. Our platform enables users to browse,
            search, and apply for properties directly using just their phone.
          </p>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-2xl font-semibold text-gray-900 mb-10">
            💡 Why Choose Us
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            <div className="flex items-start gap-4 p-5 rounded-xl border hover:shadow-md transition">
              <FaCheckCircle className="text-gray-800 mt-1" />
              <p className="text-gray-700">Smart and fast search filters</p>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-xl border hover:shadow-md transition">
              <FaUserShield className="text-gray-800 mt-1" />
              <p className="text-gray-700">
                100% verified listings & trusted agents
              </p>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-xl border hover:shadow-md transition">
              <FaMobileAlt className="text-gray-800 mt-1" />
              <p className="text-gray-700">Easy-to-use mobile interface</p>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-xl border hover:shadow-md transition">
              <FaHandshake className="text-gray-800 mt-1" />
              <p className="text-gray-700">
                Fair and transparent service – just 10% fee
              </p>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-xl border hover:shadow-md transition">
              <FaMapMarkedAlt className="text-gray-800 mt-1" />
              <p className="text-gray-700">
                Listings across major cities and schools
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* VISION */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            🚀 Our Vision
          </h2>

          <p className="text-gray-600 leading-relaxed">
            To become Africa’s most trusted and innovative housing platform —
            where anyone, from students to families, can confidently find a
            place to call home.
          </p>

        </div>
      </section>

      {/* FOOTER MESSAGE */}
      <section className="py-20 text-center border-t">
        <p className="text-lg text-gray-700">
          Welcome to <span className="font-semibold">ARCE</span> —{" "}
          <em className="text-gray-500">Housing Made Simple.</em>
        </p>
      </section>

    </div>
  );
}
"use client";
import React, { useState, useEffect } from "react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  message: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Jane Doe",
    role: "Student",
    image: "/Images/customer-5.jpg",
    message: "Finding a safe and affordable lodge has never been easier. The platform made the process seamless."
  },
  {
    id: 2,
    name: "John Smith",
    role: "Tenant",
    image: "/Images/customer-4.jpg",
    message: "Listings are accurate, and I quickly found a place near my school. Highly recommend!"
  },
  {
    id: 3,
    name: "Mary Johnson",
    role: "Student",
    image: "/Images/customer-3.jpg",
    message: "The app is simple, clean, and fast. It made house hunting stress-free for me."
  },
];

const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">What Our Tenants Are Saying</h2>

        <div className="relative h-72 md:h-64">
          {testimonials.map((t, index) => (
            <div
              key={t.id}
              className={`absolute inset-0 flex flex-col justify-center items-center transition-all duration-700 ease-in-out transform ${
                index === current ? "opacity-100 scale-100 z-10" : "opacity-0 scale-95 z-0"
              }`}
            >
              <div className="bg-white rounded-xl shadow-md p-8 md:p-10 w-full md:w-3/4 lg:w-2/3">
                <p className="text-gray-700 text-lg md:text-xl italic mb-6">"{t.message}"</p>
                <div className="flex items-center justify-center gap-4 mt-4">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-14 h-14 md:w-16 md:h-16 rounded-full object-cover border-2 border-gray-300"
                  />
                  <div className="text-left">
                    <h4 className="font-semibold text-gray-900">{t.name}</h4>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation dots */}
        <div className="flex justify-center mt-8 gap-3">
          {testimonials.map((_, idx) => (
            <span
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
                idx === current ? "bg-gray-900 scale-125" : "bg-gray-400"
              }`}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
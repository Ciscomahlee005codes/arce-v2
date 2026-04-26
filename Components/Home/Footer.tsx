"use client";
import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About / Branding */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-white">ARCE Housing</h3>
          <p className="text-gray-400">
            Connecting tenants and landlords seamlessly. Find your next home or lodge with ease.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="#" className="hover:text-white transition-colors">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-2">
          <h4 className="text-xl font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="/viewHomes" className="hover:text-white transition-colors">Listings</a></li>
            <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-2">
          <h4 className="text-xl font-semibold text-white mb-4">Contact Us</h4>
          <p>Email: <a href="mailto:info@arcehousing.com" className="hover:text-white transition-colors">info@arcehousing.com</a></p>
          <p>Phone: <a href="tel:+2348012345678" className="hover:text-white transition-colors">+234 801 234 5678</a></p>
          <p>Address: 123 Main Street, Port Harcourt, Nigeria</p>
        </div>
      </div>

      {/* Bottom line */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} ARCE Housing. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
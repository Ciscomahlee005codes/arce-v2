"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

import { FaBell, FaHistory } from "react-icons/fa";
import { BsChatSquareTextFill, BsBuildingsFill } from "react-icons/bs";
import { FaCircleUser } from "react-icons/fa6";
import { AiFillHome } from "react-icons/ai";
import { FiMoon, FiSun } from "react-icons/fi";

const NavBar = () => {
  const router = useRouter();
  const pathname = usePathname();

  const [isSticky, setIsSticky] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifications = 3;
  const messages = 5;

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "View Homes", href: "/viewHomes" },
    { name: "About Us", href: "/about" },
    { name: "Rental History", href: "/rentalHistory" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <>
      {/* HEADER */}
      <header
        className={`w-full z-50 transition-all duration-300 ${
          isSticky
            ? "fixed top-0 backdrop-blur-lg bg-white/70 dark:bg-black/60 shadow-md border-b"
            : "relative"
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-16 py-4">

          {/* Logo */}
          <Link href="/" className={`flex items-center text-2xl  gap-5 transition-colors duration-300 ${
    isSticky
      ? "text-[#13118a] dark:text-white"
      : "text-stone-900 dark:text-stone-900"
  }`}>
            ARCE.
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-8 bg-white shadow-md px-6 py-2 rounded-full">

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium group ${
                  pathname === link.href ? "text-[#13118a]" : ""
                }`}
              >
                {link.name}

                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#13118a] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}

          </ul>

          {/* Right Icons */}
          <div
  className={`flex items-center gap-5 transition-colors duration-300 ${
    isSticky
      ? "text-[#13118a] dark:text-white"
      : "text-stone-900 dark:text-stone-900"
  }`}
>

            {/* Dark mode */}
            <button onClick={toggleDarkMode}>
              {darkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>

            {/* Notification */}
            <div
              className="relative cursor-pointer"
              onClick={() => router.push("/notifications")}
            >
              <FaBell size={18} />

              {notifications > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] px-1.5 rounded-full">
                  {notifications}
                </span>
              )}
            </div>

           {/* Chat */}
<div
  className="relative cursor-pointer"
  onClick={() => router.push("/userChats")}
>
  <BsChatSquareTextFill size={18} />

  {messages > 0 && (
    <span className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] px-1.5 rounded-full">
      {messages}
    </span>
  )}
</div>

            {/* Profile */}
            <div className="relative">

              <FaCircleUser
                size={24}
                className="cursor-pointer"
                onClick={() => setProfileOpen(!profileOpen)}
              />

              {profileOpen && (
                <div className="absolute right-0 mt-3 w-44 bg-white dark:bg-gray-900 shadow-lg rounded-lg py-2">

                  <Link
                    href="/profile"
                    className="block px-4 py-2 text-amber-50 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Profile
                  </Link>

                  <Link
                    href="/settings"
                    className="block px-4 py-2 text-amber-50 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Settings
                  </Link>

                  <button className="w-full text-left px-4 py-2 text-amber-50 hover:bg-gray-100 dark:hover:bg-gray-700">
                    Logout
                  </button>

                </div>
              )}

            </div>

          </div>
        </div>
      </header>

      {/* MOBILE BOTTOM NAV */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full bg-[#eeefff] border-t flex justify-around items-center py-2 z-50">

        {/* Home */}
        <Link
          href="/"
          className={`flex flex-col items-center text-sm transition ${
            pathname === "/"
              ? "text-[#13118a] font-semibold scale-110"
              : "text-gray-700"
          }`}
        >
          <AiFillHome size={20} />
          <span className="text-xs mt-1">Home</span>
        </Link>

        {/* Homes */}
        <Link
          href="/viewHomes"
          className={`flex flex-col items-center text-sm transition ${
            pathname === "/viewHomes"
              ? "text-[#13118a] font-semibold scale-110"
              : "text-gray-700"
          }`}
        >
          <BsBuildingsFill size={20} />
          <span className="text-xs mt-1">View Homes</span>
        </Link>

        {/* History */}
        <Link
          href="/rentalHistory"
          className={`flex flex-col items-center text-sm transition ${
            pathname === "/rentalHistory"
              ? "text-[#13118a] font-semibold scale-110"
              : "text-gray-700"
          }`}
        >
          <FaHistory size={20} />
          <span className="text-xs mt-1">Rental History</span>
        </Link>

        {/* Profile */}
        <Link
          href="/profile"
          className={`flex flex-col items-center text-sm transition ${
            pathname === "/profile"
              ? "text-[#13118a] font-semibold scale-110"
              : "text-gray-700"
          }`}
        >
          <FaCircleUser size={20} />
          <span className="text-xs mt-1">Profile</span>
        </Link>

      </div>
    </>
  );
};

export default NavBar;
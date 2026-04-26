"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

export default function AuthPage() {
  const router = useRouter();

  const [isLoginForm, setIsLoginForm] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "tenant",
  });

  const handleToggleForm = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      role: "tenant",
    });

    setIsLoginForm((prev) => !prev);
  };

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ---------------- LOGIN ----------------

  const handleLogin = async () => {
    const { email, password } = formData;

    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE}/auth/${formData.role}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });

      if (!response.ok) throw new Error("Login failed");

      const data = await response.json();
      const role = data.role;

      switch (role) {
        case "tenant":
          router.push("/home");
          break;
        case "student":
          router.push("/student/dashboard");
          break;
        case "landlord":
          router.push("/landlord/dashboard");
          break;
        case "agent":
          router.push("/dashboard/home");
          break;
        default:
          router.push("/home");
      }
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 overflow-x-hidden">

      {/* MOBILE IMAGE */}

      <div className="relative w-full h-[220px] md:hidden">
        <Image
          src="/Images/House-4.jpg"
          alt="House"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* DESKTOP LAYOUT */}

      <div className="grid md:grid-cols-2 min-h-screen">

        {/* IMAGE SIDE (desktop only) */}

        <div className="relative hidden md:block">
          <Image
            src="/Images/House-4.jpg"
            alt="House"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* FORM */}

        <div className="flex items-center justify-center px-6 py-10 md:py-0">

          <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">

            <AnimatePresence mode="wait">

              {isLoginForm ? (
                <motion.div
                  key="login"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-5"
                >

                  <h2 className="text-3xl font-bold text-blue-900">
                    Welcome Back to ARCE
                  </h2>

                  <input
                    name="email"
                    placeholder="Email"
                    onChange={handleInputChange}
                    className="input"
                  />

                  <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    onChange={handleInputChange}
                    className="input"
                  />

                  <select
                    name="role"
                    onChange={handleInputChange}
                    className="input"
                  >
                    <option value="tenant">Tenant</option>
                    <option value="student">Student</option>
                    <option value="landlord">Landlord</option>
                    <option value="agent">Agent</option>
                  </select>

                  <button onClick={handleLogin} className="primary-btn">
                    {isLoading ? "Logging in..." : "Sign In"}
                  </button>

                  <p
                    className="text-sm text-right text-blue-900 cursor-pointer"
                    onClick={() =>
                      router.push(`/forgot-password?role=${formData.role}`)
                    }
                  >
                    Forgot Password?
                  </p>

                  <p
                    className="text-sm cursor-pointer text-center"
                    onClick={handleToggleForm}
                  >
                    Don’t have an account?
                    <span className="text-blue-900 font-semibold ml-1">
                      Sign Up
                    </span>
                  </p>

                </motion.div>
              ) : (
                <motion.div
                  key="signup"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-5"
                >

                  <h2 className="text-3xl font-bold text-blue-900">
                    Create an Account
                  </h2>

                  <input name="fullName" placeholder="Full Name" onChange={handleInputChange} className="input"/>
                  <input name="email" placeholder="Email" onChange={handleInputChange} className="input"/>
                  <input name="phone" placeholder="Phone Number" onChange={handleInputChange} className="input"/>
                  <input name="password" type="password" placeholder="Password" onChange={handleInputChange} className="input"/>
                  <input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleInputChange} className="input"/>

                  <select name="role" onChange={handleInputChange} className="input">
                    <option value="tenant">Tenant</option>
                    <option value="student">Student</option>
                    <option value="landlord">Landlord</option>
                    <option value="agent">Agent</option>
                  </select>

                  <button className="primary-btn">
                    Sign Up
                  </button>

                  <p
                    className="text-sm cursor-pointer text-center"
                    onClick={handleToggleForm}
                  >
                    Already have an account?
                    <span className="text-blue-900 font-semibold ml-1">
                      Login
                    </span>
                  </p>

                </motion.div>
              )}

            </AnimatePresence>

          </div>

        </div>

      </div>

      <style jsx>{`
        .input {
          width: 100%;
          border: 1px solid #e5e7eb;
          padding: 0.9rem;
          border-radius: 8px;
          font-size: 0.95rem;
        }

        .primary-btn {
          width: 100%;
          background: #13118a;
          color: white;
          padding: 0.9rem;
          border-radius: 8px;
          font-weight: 500;
          transition: 0.3s;
        }

        .primary-btn:hover {
          background: #0e0ba5;
        }
      `}</style>

    </div>
  );
}
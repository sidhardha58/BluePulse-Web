"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleLogin = (e: { preventDefault: () => void }) => {
    e.preventDefault();

    if (email === "admin@bluepulse.com" && password === "admin@123") {
      localStorage.setItem("user", "admin");
      window.dispatchEvent(new Event("storage"));
      router.push("/monitor");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-white px-4">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-xl p-10"
      >
        {/* Header */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-semibold text-[#1E2A38]">
            Welcome Back
          </h2>
          <p className="text-gray-500 text-sm mt-2">
            Login to your BluePulse account
          </p>
        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="text-sm text-gray-600 mb-1 block">Email</label>
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="email"
              placeholder="email"
              className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4FC3F7] focus:border-transparent transition"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="text-sm text-gray-600 mb-1 block">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4FC3F7] focus:border-transparent transition"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
          </div>
        </div>

        {/* Button */}
        <button className="w-full bg-[#1E2A38] text-white py-2.5 rounded-lg font-medium hover:bg-[#2D3E50] transition shadow-md cursor-pointer">
          Sign In
        </button>

        {/* Extra */}
        <p className="text-xs text-gray-400 text-center mt-6">
          Protected system • Authorized access only
        </p>
      </form>
    </div>
  );
}

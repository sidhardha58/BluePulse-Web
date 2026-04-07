"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [loggedIn, setLoggedIn] = useState(false);
  const router = useRouter();

  const checkLogin = () => {
    const user = localStorage.getItem("user");
    setLoggedIn(!!user);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    checkLogin();
    window.addEventListener("storage", checkLogin);

    return () => window.removeEventListener("storage", checkLogin);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setLoggedIn(false);

    // Notify Navbar instantly
    window.dispatchEvent(new Event("storage"));

    // 🔹 Redirect immediately to login page
    router.push("/login");
  };

  return (
    <nav className="w-full bg-[#1E2A38] text-white shadow-lg">
      <div className="w-full px-10 py-5 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide">BluePulse</h1>

        {/* Links */}
        <div className="flex items-center space-x-10 text-lg">
          <Link href="/" className="hover:text-[#4FC3F7] transition">
            Home
          </Link>

          <Link href="/about" className="hover:text-[#4FC3F7] transition">
            About
          </Link>


          <Link href="/monitor" className="hover:text-[#4FC3F7] transition">
            Analysis
          </Link>

          {loggedIn ? (
            <button
              onClick={handleLogout}
              className="bg-[#4FC3F7] px-4 py-2 rounded-lg text-white hover:bg-opacity-90 transition shadow-md"
            >
              Logout
            </button>
          ) : (
            <Link href="/login" className="hover:text-[#4FC3F7] transition">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

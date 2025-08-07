"use client";
import { useState } from 'react';
import Link from 'next/link';
import LoginModal from '../components/LoginModal'; // Adjust path as needed

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600">
          <Link href="/">VK Tuitions</Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-6">
          <Link href="#home" className="text-gray-700 hover:text-blue-600 transition">Home</Link>
          <Link href="#about" className="text-gray-700 hover:text-blue-600 transition">About Us</Link>
          <Link href="#services" className="text-gray-700 hover:text-blue-600 transition">Services</Link>
          <Link href="#contact" className="text-gray-700 hover:text-blue-600 transition">Contact</Link>
          
          <button
            onClick={() => setShowLogin(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Login / Register
          </button>

          <a
            href="tel:+919999999999"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Call Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-4">
          <button
            onClick={() => setShowLogin(true)}
            className="text-blue-600 font-medium hover:underline"
          >
            Login
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-blue-600 focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2"
              viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md px-6 py-4 space-y-4">
          <Link href="#home" className="block text-gray-700 hover:text-blue-600">Home</Link>
          <Link href="#about" className="block text-gray-700 hover:text-blue-600">About Us</Link>
          <Link href="#services" className="block text-gray-700 hover:text-blue-600">Services</Link>
          <Link href="#contact" className="block text-gray-700 hover:text-blue-600">Contact</Link>
          <button
            onClick={() => setShowLogin(true)}
            className="text-blue-600 hover:underline"
          >
            Login / Register
          </button>
          <a
            href="tel:+919999999999"
            className="block text-center bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Call Now
          </a>
        </div>
      )}

      {/* Login Modal */}
      <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
    </nav>
  );
}

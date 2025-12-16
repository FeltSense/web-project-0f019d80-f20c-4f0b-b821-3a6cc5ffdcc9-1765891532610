'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/50">
  <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
    {/* Logo/Brand */}
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-500 rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-lg">C</span>
      </div>
      <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
        Creative
      </span>
    </div>

    {/* Desktop Navigation */}
    <div className="hidden md:flex items-center gap-8">
      <Link href="/" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200 text-sm">
        Home
      </Link>
      <a href="#portfolio" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200 text-sm">
        Portfolio
      </a>
      <a href="#services" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200 text-sm">
        Services
      </a>
      <a href="#about" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200 text-sm">
        About
      </a>
      <a href="#contact" className="text-slate-700 hover:text-blue-600 font-medium transition-colors duration-200 text-sm">
        Contact
      </a>
    </div>

    {/* CTA Button */}
    <div className="hidden md:block">
      <button className="bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white px-6 py-2 rounded-lg font-medium text-sm transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105">
        Get Started
      </button>
    </div>

    {/* Mobile Menu Button */}
    <button 
      className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 hover:bg-slate-100 rounded-lg transition-colors"
      aria-label="Toggle menu"
    >
      <span className="w-6 h-0.5 bg-slate-700 rounded-full"></span>
      <span className="w-6 h-0.5 bg-slate-700 rounded-full"></span>
      <span className="w-6 h-0.5 bg-slate-700 rounded-full"></span>
    </button>
  </div>

  {/* Mobile Navigation Drawer */}
  <div className="hidden md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200/50 shadow-xl">
    <div className="flex flex-col gap-1 p-6">
      <Link href="/" className="text-slate-700 hover:text-blue-600 font-medium py-3 px-4 rounded-lg hover:bg-blue-50 transition-all duration-200">
        Home
      </Link>
      <a href="#portfolio" className="text-slate-700 hover:text-blue-600 font-medium py-3 px-4 rounded-lg hover:bg-blue-50 transition-all duration-200">
        Portfolio
      </a>
      <a href="#services" className="text-slate-700 hover:text-blue-600 font-medium py-3 px-4 rounded-lg hover:bg-blue-50 transition-all duration-200">
        Services
      </a>
      <a href="#about" className="text-slate-700 hover:text-blue-600 font-medium py-3 px-4 rounded-lg hover:bg-blue-50 transition-all duration-200">
        About
      </a>
      <a href="#contact" className="text-slate-700 hover:text-blue-600 font-medium py-3 px-4 rounded-lg hover:bg-blue-50 transition-all duration-200">
        Contact
      </a>
      <button className="bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 w-full mt-2">
        Get Started
      </button>
    </div>
  </div>
</nav>
  );
}
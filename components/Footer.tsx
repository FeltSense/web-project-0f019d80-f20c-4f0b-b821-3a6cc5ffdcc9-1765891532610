'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
  {/* Main Footer Content */}
  <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
    <div className="grid md:grid-cols-4 gap-8 md:gap-12 lg:gap-16">
      {/* Brand Section */}
      <div className="flex flex-col">
        <h3 className="text-white text-xl font-bold mb-6">Creative Business</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Empowering brands with innovative creative solutions that inspire, engage, and transform.
        </p>
        <div className="flex gap-4 mt-6">
          <a href="#" className="w-6 h-6 text-gray-400 hover:text-white transition-colors duration-300">
            <svg fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a href="#" className="w-6 h-6 text-gray-400 hover:text-white transition-colors duration-300">
            <svg fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 002.856-3.51 10 10 0 01-2.836.856 4.958 4.958 0 002.165-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
          </a>
          <a href="#" className="w-6 h-6 text-gray-400 hover:text-white transition-colors duration-300">
            <svg fill="currentColor" viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <path fill="white" d="M16.6915026,12.4744748 L16.6915026,12.4744748 C16.6915026,14.1002199 15.3139769,15.4744748 13.6158192,15.4744748 C11.9176515,15.4744748 10.5401258,14.1002199 10.5401258,12.4744748 C10.5401258,10.8487297 11.9176515,9.4744748 13.6158192,9.4744748 C15.3139769,9.4744748 16.6915026,10.8487297 16.6915026,12.4744748 M19.2,5 L5,5 C3.9,5 3,5.9 3,7 L3,17 C3,18.1 3.9,19 5,19 L19.2,19 C20.1,19 21,18.1 21,17 L21,7 C21,5.9 20.1,5 19.2,5 M13.6158192,17 C11.4181618,17 9.6158192,15.1976575 9.6158192,12.9999505 C9.6158192,10.8022435 11.4181618,8.99990047 13.6158192,8.99990047 C15.8134766,8.99990047 17.6158192,10.8022435 17.6158192,12.9999505 C17.6158192,15.1976575 15.8134766,17 13.6158192,17 M18,7 C17.45,7 17,6.55 17,6 C17,5.45 17.45,5 18,5 C18.55,5 19,5.45 19,6 C19,6.55 18.55,7 18,7"/>
            </svg>
          </a>
          <a href="#" className="w-6 h-6 text-gray-400 hover:text-white transition-colors duration-300">
            <svg fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.438-.103.25-.129.599-.129.948v5.419h-3.554s.05-8.789 0-9.514h3.554v1.347c.42-.648 1.36-1.573 3.322-1.573 2.429 0 4.251 1.574 4.251 4.963v4.777zM5.337 8.855c-1.144 0-1.915-.758-1.915-1.705 0-.951.77-1.71 1.919-1.71 1.14 0 1.913.759 1.913 1.71 0 .947-.775 1.705-1.917 1.705zm1.581 11.597H3.715V9.938h3.203v10.514zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Services Section */}
      <div>
        <h4 className="text-white text-lg font-semibold mb-6">Services</h4>
        <ul className="space-y-2">
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Brand Strategy
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Creative Design
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Digital Marketing
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Content Creation
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Social Media
            </a>
          </li>
        </ul>
      </div>

      {/* Company Section */}
      <div>
        <h4 className="text-white text-lg font-semibold mb-6">Company</h4>
        <ul className="space-y-2">
          <li>
            <a href="/" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Home
            </a>
          </li>
          <li>
            <a href="#portfolio" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Portfolio
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              About Us
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Privacy Policy
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
              Terms of Service
            </a>
          </li>
        </ul>
      </div>

      {/* Contact Section */}
      <div>
        <h4 className="text-white text-lg font-semibold mb-6">Contact</h4>
        <div className="space-y-4">
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Email</p>
            <a href="mailto:hello@creativebusiness.com" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm">
              hello@creativebusiness.com
            </a>
          </div>
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Phone</p>
            <a href="tel:+1234567890" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm">
              +1 (234) 567-890
            </a>
          </div>
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Location</p>
            <p className="text-gray-300 text-sm">
              San Francisco, CA
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Bottom Bar */}
  <div className="border-t border-slate-800">
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 mt-4">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-400 text-sm">
          © 2025 Creative Business. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
            Privacy
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
            Terms
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">
            Cookies
          </a>
        </div>
      </div>
    </div>
  </div>
</footer>
  );
}
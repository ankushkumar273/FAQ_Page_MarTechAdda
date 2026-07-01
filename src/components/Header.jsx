import React, { useState } from 'react';

export default function Header({ onNavigate, currentView }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleLogoClick = () => {
    if (onNavigate) {
      onNavigate('faq');
    }
  };

  const handleFAQClick = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('faq');
    }
    setIsOpen(false);
  };

  return (
    <header className="border-b border-gray-100/80 bg-white/85 backdrop-blur-md sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={handleLogoClick}
          className="flex items-center focus:outline-none cursor-pointer transition-transform duration-200 hover:scale-102 active:scale-98"
          aria-label="Home"
        >
          <svg
            viewBox="0 0 300 240"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-9 h-9 sm:w-10 sm:h-10 flex-shrink-0"
          >
            {/* Heads */}
            <circle cx="80" cy="45" r="18" fill="#35D0A4" />
            <circle cx="150" cy="25" r="20" fill="#48494F" />
            <circle cx="220" cy="45" r="18" fill="#FF723C" />
            
            {/* Rings */}
            <circle cx="150" cy="155" r="60" stroke="#48494F" strokeWidth="18" fill="none" />
            <circle cx="80" cy="135" r="60" stroke="#35D0A4" strokeWidth="18" fill="none" />
            <circle cx="220" cy="135" r="60" stroke="#FF723C" strokeWidth="18" fill="none" />
            <path d="M 98,125 A 60 60 0 0,0 98,185" stroke="#48494F" strokeWidth="18" fill="none" />
            <path d="M 202,125 A 60 60 0 0,1 202,185" stroke="#48494F" strokeWidth="18" fill="none" />
          </svg>
          <span className="ml-2.5 text-[18px] sm:text-[19px] font-black tracking-tight font-sans select-none flex items-center">
            <span className="text-[#0F766E]">MarTech</span>
            <span className="text-[#F97316]">Adda</span>
          </span>
        </button>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-7">
          <a
            href="#"
            className="text-[14px] font-bold text-gray-600 hover:text-[#006865] transition-colors duration-200"
          >
            Marketing Services
          </a>
          <a
            href="#"
            className="text-[14px] font-bold text-gray-600 hover:text-[#006865] transition-colors duration-200"
          >
            How It Works
          </a>
          <a
            href="#"
            className="text-[14px] font-bold text-gray-600 hover:text-[#006865] transition-colors duration-200"
          >
            Resources
          </a>
          <button
            type="button"
            onClick={handleFAQClick}
            className={`text-[14px] font-bold transition-colors focus:outline-none cursor-pointer py-1 relative hover:text-[#006865] duration-200 ${
              currentView === 'faq' ? 'text-[#006865]' : 'text-gray-600'
            }`}
          >
            FAQ
            {currentView === 'faq' && (
              <span className="absolute bottom-[-3px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#006865]" />
            )}
          </button>
          <a
            href="#"
            className="text-[14px] font-bold text-gray-600 hover:text-[#006865] transition-colors duration-200"
          >
            For Experts
          </a>
        </nav>

        {/* Action Buttons & Hamburger (Mobile/Desktop) */}
        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href="#"
            className="hidden sm:inline-block text-[14px] font-bold text-[#006865] hover:text-[#005c59] transition-colors hover:scale-105 active:scale-95 duration-200"
          >
            Login
          </a>
          <button
            type="button"
            className="bg-[#006865] hover:bg-[#005c59] text-white text-[13px] sm:text-[14px] font-bold px-5 py-2.5 rounded-xl transition-all shadow-sm shadow-[#006865]/10 hover:shadow-md hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            Join as Expert
          </button>

          {/* Hamburger button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-1.5 rounded-xl text-gray-500 hover:text-gray-900 hover:bg-gray-100/80 transition-colors focus:outline-none cursor-pointer"
            aria-expanded={isOpen}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-gray-100/50 bg-white ${
          isOpen ? 'max-h-80 opacity-100 py-4' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-5 flex flex-col gap-3.5">
          <a
            href="#"
            className="text-[14px] font-bold text-gray-600 hover:text-[#006865] py-1 transition-colors"
          >
            Marketing Services
          </a>
          <a
            href="#"
            className="text-[14px] font-bold text-gray-600 hover:text-[#006865] py-1 transition-colors"
          >
            How It Works
          </a>
          <a
            href="#"
            className="text-[14px] font-bold text-gray-600 hover:text-[#006865] py-1 transition-colors"
          >
            Resources
          </a>
          <button
            type="button"
            onClick={handleFAQClick}
            className={`w-full text-left text-[14px] font-bold py-1 transition-colors focus:outline-none ${
              currentView === 'faq' ? 'text-[#006865]' : 'text-gray-600 hover:text-[#006865]'
            }`}
          >
            FAQ
          </button>
          <a
            href="#"
            className="text-[14px] font-bold text-gray-600 hover:text-[#006865] py-1 transition-colors"
          >
            For Experts
          </a>
          <a
            href="#"
            className="sm:hidden text-[14px] font-bold text-[#006865] py-1 transition-colors"
          >
            Login
          </a>
        </div>
      </div>
    </header>
  );
}

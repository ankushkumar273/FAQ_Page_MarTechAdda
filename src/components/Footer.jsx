import React from 'react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-[#18181A] text-gray-400 py-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
        {/* Left Column - Brand Info */}
        <div className="flex flex-col gap-4">
          <button
            type="button"
            onClick={() => onNavigate && onNavigate('faq')}
            className="flex items-center focus:outline-none cursor-pointer text-left w-fit"
            aria-label="Home"
          >
            <svg
              viewBox="0 0 300 240"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-9 h-9"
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
          </button>
          <p className="text-[13px] leading-relaxed text-gray-500 max-w-xs">
            Neutral Marketing Discovery & Safe Engagement. Building the future of marketing work.
          </p>
          <div className="mt-2 relative">
            <input
              type="text"
              readOnly
              placeholder="business@martechadda.com"
              className="w-full bg-[#202024] border border-gray-800 rounded px-4 py-2.5 text-[13px] text-gray-300 placeholder-gray-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Company Column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-semibold text-[13px] uppercase tracking-wider">Company</h4>
          <ul className="flex flex-col gap-2.5 text-[13px]">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Comparison
              </a>
            </li>
          </ul>
        </div>

        {/* Resources Column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-semibold text-[13px] uppercase tracking-wider">Resources</h4>
          <ul className="flex flex-col gap-2.5 text-[13px]">
            <li>
              <button
                type="button"
                onClick={() => onNavigate && onNavigate('faq')}
                className="hover:text-white transition-colors text-[#00A896] text-left focus:outline-none cursor-pointer font-medium"
              >
                FAQ's
              </button>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Testimonials
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>

        {/* Social & Status Column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-semibold text-[13px] uppercase tracking-wider">Social</h4>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="w-9 h-9 rounded-full bg-[#202024] hover:bg-[#2c2c30] text-gray-300 flex items-center justify-center transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 10.742l8.99 4.496m0 0l-8.99 4.498m8.99-4.496l-8.99-4.498m13.483-3.486L12 12m0 0L4.517 7.258M12 12v9.75" />
              </svg>
            </button>
            <button
              type="button"
              className="w-9 h-9 rounded-full bg-[#202024] hover:bg-[#2c2c30] text-gray-300 flex items-center justify-center transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
            <button
              type="button"
              className="w-9 h-9 rounded-full bg-[#202024] hover:bg-[#2c2c30] text-gray-300 flex items-center justify-center transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101M3 12h18" />
              </svg>
            </button>
          </div>
          <div className="mt-4 flex items-center gap-2 text-[12px] text-gray-500">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse inline-block"></span>
            <span>System Status: Operational</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between text-[12px] text-gray-600 gap-4">
        <span>© 2026 MarTechAdda. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-white transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}

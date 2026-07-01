import React from 'react';

export default function SearchInput({ value, onChange, onClear }) {
  return (
    <div className="max-w-2xl mx-auto px-4 mb-9 w-full relative z-10">
      {/* Search Input Card (Height 64px, Border Radius 18px, Soft Branded Focus Glow) */}
      <div className="relative h-16 bg-white border border-gray-200/70 rounded-[18px] shadow-[0_10px_30px_rgba(0,104,101,0.015)] hover:shadow-[0_12px_35px_rgba(0,104,101,0.04)] focus-within:border-[#006865]/40 focus-within:shadow-[0_12px_35px_rgba(0,104,101,0.02),0_0_0_4px_rgba(0,104,101,0.06)] transition-all duration-300 flex items-center">
        {/* Search Icon */}
        <div className="pl-5 pr-3 text-gray-400 flex-shrink-0">
          <svg
            className="w-5 h-5 transition-colors duration-200"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.602 10.602z" />
          </svg>
        </div>

        {/* Input Field */}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Ask a question... (e.g., 'How do I reset my password?')"
          className="w-full h-full pr-12 text-[14.5px] font-bold text-gray-800 placeholder-gray-500/90 bg-transparent border-none outline-none focus:ring-0"
        />

        {/* Clear Button (only visible if input is not empty) */}
        {value && (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-4 p-1.5 rounded-full text-gray-450 hover:text-gray-600 hover:bg-gray-150 transition-colors focus:outline-none cursor-pointer"
            aria-label="Clear search"
          >
            <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Popular Quick Searches (Pill Layout) */}
      <div className="flex flex-wrap items-center justify-center gap-3 mt-4.5 text-[12.5px] text-gray-500 font-medium w-full">
        <span className="font-semibold tracking-wide mr-1 select-none">Popular queries:</span>
        {['verification', 'reset password', 'milestones'].map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => onChange(term)}
            className="bg-white border border-gray-200/70 text-[#006865] text-[12.5px] font-bold px-3.5 py-1.5 rounded-full shadow-[0_2px_6px_rgba(0,104,101,0.015)] hover:bg-[#FAFDFD] hover:border-[#006865]/35 hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 cursor-pointer focus:outline-none"
          >
            {term}
          </button>
        ))}
      </div>
    </div>
  );
}

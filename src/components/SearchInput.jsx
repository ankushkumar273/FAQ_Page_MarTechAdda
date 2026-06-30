import React from 'react';

export default function SearchInput({ value, onChange, onClear }) {
  return (
    <div className="max-w-2xl mx-auto px-4 mb-9 w-full relative z-10">
      <div className="relative bg-white border border-gray-200/70 rounded-[20px] shadow-[0_12px_35px_rgba(0,104,101,0.02)] hover:shadow-[0_16px_40px_rgba(0,104,101,0.045)] focus-within:border-[#006865]/40 focus-within:ring-4 focus-within:ring-[#006865]/5 transition-all duration-300 flex items-center">
        {/* Search Icon */}
        <div className="pl-5 pr-3 text-gray-400 flex-shrink-0">
          <svg className="w-5 h-5 transition-colors duration-200 focus-within:text-[#006865]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Input Field */}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Ask a question... (e.g., 'How do I reset my password?')"
          className="w-full py-5 pr-12 text-[14.5px] font-bold text-gray-800 placeholder-gray-400 bg-transparent border-none outline-none focus:ring-0"
        />

        {/* Clear Button (only visible if input is not empty) */}
        {value && (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-4 p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors focus:outline-none cursor-pointer"
            aria-label="Clear search"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Popular Quick Searches */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-3.5 text-[12.5px] text-gray-400 font-medium">
        <span>Popular queries:</span>
        {['verification', 'reset password', 'milestones'].map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => onChange(term)}
            className="text-[#006865] hover:text-[#005c59] hover:underline cursor-pointer font-bold focus:outline-none transition-colors"
          >
            {term}
          </button>
        ))}
      </div>
    </div>
  );
}

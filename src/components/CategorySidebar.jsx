import React from 'react';
import { faqCategories } from '../data/faqData';

export default function CategorySidebar({ activeCategoryId, onSelectCategory }) {
  return (
    <div className="w-full md:w-60 flex-shrink-0">
      {/* Sidebar Container (Rounded 20px, Soft Brand-Teal Tint Shadow) */}
      <div className="bg-white border border-gray-200/50 rounded-[20px] p-4.5 shadow-[0_10px_35px_rgba(0,104,101,0.02)] sticky top-24">
        <h3 className="text-[11px] font-extrabold text-gray-400 uppercase tracking-widest mb-4.5 px-2.5 select-none">
          Browse Categories
        </h3>
        
        {/* Categories List Wrapper with increased spacing gap between items */}
        <div className="flex flex-row md:flex-col gap-2.5 overflow-x-auto md:overflow-y-auto md:max-h-[460px] no-scrollbar pb-3 md:pb-0 scroll-smooth">
          {faqCategories.map((category) => {
            const isActive = category.id === activeCategoryId;
            
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className={`flex-shrink-0 md:w-full flex items-center justify-between text-left pl-5.5 pr-4 py-3 rounded-xl text-[13.5px] transition-all duration-200 cursor-pointer focus:outline-none hover:translate-x-0.5 active:scale-[0.99] ${
                  isActive
                    ? 'bg-[#006865] text-white font-bold shadow-sm shadow-[#006865]/10'
                    : 'text-gray-600 bg-white hover:bg-[#F0FAF9]/70 hover:text-[#006865] border border-transparent font-semibold'
                }`}
              >
                {/* Category Label (Vertically Centered with slight left padding boost) */}
                <span className="tracking-tight py-0.5">{category.name}</span>

                {isActive && (
                  /* Chevron Right Icon (Visible on active state) */
                  <svg
                    className="w-3.5 h-3.5 text-white flex-shrink-0 ml-2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

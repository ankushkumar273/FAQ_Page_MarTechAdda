import React from 'react';
import { faqCategories } from '../data/faqData';

export default function CategorySidebar({ activeCategoryId, onSelectCategory }) {
  return (
    <div className="w-full md:w-60 flex-shrink-0">
      <div className="bg-white border border-gray-200/50 rounded-[20px] p-4 shadow-[0_8px_30px_rgb(0,0,0,0.015)] sticky top-24">
        <h3 className="text-[11px] font-extrabold text-gray-400 uppercase tracking-widest mb-3.5 px-2">
          Browse Categories
        </h3>
        
        {/* Categories List Wrapper with smooth hidden scrollbar */}
        <div className="flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-y-auto md:max-h-[450px] no-scrollbar pb-3 md:pb-0 scroll-smooth">
          {faqCategories.map((category) => {
            const isActive = category.id === activeCategoryId;
            
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className={`flex-shrink-0 md:w-full flex items-center justify-between text-left px-3.5 py-2.5 rounded-xl text-[13.5px] font-bold transition-all duration-200 cursor-pointer focus:outline-none hover:scale-[1.01] active:scale-[0.99] ${
                  isActive
                    ? 'bg-[#006865] text-white shadow-sm shadow-[#006865]/10'
                    : 'text-gray-600 hover:text-[#006865] hover:bg-gray-50/80'
                }`}
              >
                <span>{category.name}</span>
                {isActive && (
                  /* Chevron Right Icon (desktop only for layout elegance) */
                  <svg
                    className="hidden md:block w-4 h-4 text-white"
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

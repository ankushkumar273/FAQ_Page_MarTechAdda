import React from 'react';

const FAQItem = React.memo(({ item, isOpen, onToggle }) => {
  return (
    <div
      className={`border-b border-gray-100 py-4.5 px-4 sm:px-5 transition-all duration-300 border-l-4 ${
        isOpen
          ? 'bg-[#F6FAF9] border-l-[#006865] rounded-r-2xl shadow-[0_4px_20px_rgba(0,104,101,0.015)]'
          : 'bg-transparent border-l-transparent hover:bg-gray-50/40'
      }`}
    >
      {/* Question Header Button */}
      <button
        type="button"
        onClick={() => onToggle(item.id)}
        className="w-full flex items-center justify-between text-left focus:outline-none group py-1 cursor-pointer"
        aria-expanded={isOpen}
      >
        <h3
          className={`text-[16px] sm:text-[17px] font-bold tracking-tight transition-colors duration-250 ${
            isOpen ? 'text-[#006865]' : 'text-[#1F2937] group-hover:text-[#006865]'
          }`}
        >
          {item.question}
        </h3>
        <span className="ml-4 flex-shrink-0">
          <svg
            className={`w-4.5 h-4.5 transition-transform duration-250 ${
              isOpen ? 'rotate-180 text-[#006865]' : 'text-gray-400 group-hover:text-gray-600'
            }`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </span>
      </button>

      {/* Answer Content Panel with smooth CSS Grid height transition */}
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          {typeof item.answer === 'object' ? (
            <div className="text-[13.5px] sm:text-[14px] leading-relaxed text-[#4B5563] flex flex-col gap-4.5 pb-2 pt-4">
              <p>{item.answer.intro}</p>

              {/* Nested verification process card (special rendering) */}
              {item.answer.verificationProcess && (
                <div className="bg-[#F0FAF9] border border-[#CDECEB] rounded-xl p-5 flex flex-col gap-2.5">
                  <div className="flex items-center gap-2 text-[#006865] font-extrabold text-[11px] uppercase tracking-wider">
                    {/* Shield Check Icon */}
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                      />
                    </svg>
                    {item.answer.verificationProcess.title}
                  </div>
                  <p className="text-[13px] text-[#4B5563] leading-relaxed">
                    {item.answer.verificationProcess.content}
                  </p>
                </div>
              )}

              <p>{item.answer.outro}</p>
            </div>
          ) : (
            <div className="text-[13.5px] sm:text-[14px] leading-relaxed text-[#4B5563] pb-2 pt-4">
              <p>{item.answer}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

FAQItem.displayName = 'FAQItem';

export default FAQItem;

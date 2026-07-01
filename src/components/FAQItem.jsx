import React from 'react';

const FAQItem = React.memo(({ item, isOpen, onToggle }) => {
  return (
    <div
      className={`border rounded-2xl transition-all duration-300 ${
        isOpen
          ? 'bg-gradient-to-br from-[#F5FAF9] to-[#EBF5F4] border-[#CDECEB] border-l-4 border-l-[#006865] px-5 sm:px-6 py-5 shadow-[0_8px_30px_rgba(0,104,101,0.03)]'
          : 'bg-white border-gray-200/50 px-5 sm:px-6 py-4.5 shadow-[0_4px_20px_rgba(0,0,0,0.012)] hover:shadow-[0_8px_25px_rgba(0,104,101,0.035)] hover:scale-[1.005] hover:border-gray-200 active:scale-[0.995]'
      }`}
    >
      {/* Question Header Button */}
      <button
        type="button"
        onClick={() => onToggle(item.id)}
        className="w-full flex items-center justify-between text-left focus:outline-none group cursor-pointer"
        aria-expanded={isOpen}
      >
        {/* Left Side: Circular Icon + Question Text */}
        <div className="flex items-center gap-3.5 mr-4">
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
              isOpen
                ? 'bg-[#006865] text-white shadow-sm shadow-[#006865]/10'
                : 'bg-[#F0FAF9] text-[#006865] border border-[#CDECEB]/40 group-hover:bg-[#006865] group-hover:text-white group-hover:border-transparent'
            }`}
          >
            {isOpen ? (
              /* Minus SVG Icon */
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
              </svg>
            ) : (
              /* Help Question SVG Icon inside Teal Circle */
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
              </svg>
            )}
          </div>
          <h3
            className={`tracking-tight transition-all duration-300 font-sans ${
              isOpen
                ? 'text-[17px] sm:text-[18px] font-black text-[#006865]'
                : 'text-[15px] sm:text-[16px] font-bold text-gray-800 group-hover:text-[#006865]'
            }`}
          >
            {item.question}
          </h3>
        </div>

        {/* Right Side: Chevron Icon */}
        <span className="flex-shrink-0">
          <svg
            className={`w-4.5 h-4.5 transition-transform duration-300 ${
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

      {/* Answer Content Panel with smooth 300ms CSS Grid height transition */}
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          {/* Dashed Separator for Clean Typography Reading */}
          <div className="border-t border-dashed border-[#CDECEB] mt-4 pt-4">
            {typeof item.answer === 'object' ? (
              <div className="text-[14px] sm:text-[14.5px] leading-relaxed text-[#4B5563] flex flex-col gap-4.5">
                <p>{item.answer.intro}</p>

                {/* Nested verification process card (special rendering) */}
                {item.answer.verificationProcess && (
                  <div className="bg-white/50 border border-[#CDECEB]/70 rounded-xl p-5 flex flex-col gap-2.5">
                    <div className="flex items-center gap-2 text-[#006865] font-extrabold text-[11px] uppercase tracking-wider select-none">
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
                    <p className="text-[13px] text-[#4B5563]/90 leading-relaxed">
                      {item.answer.verificationProcess.content}
                    </p>
                  </div>
                )}

                <p>{item.answer.outro}</p>
              </div>
            ) : (
              <div className="text-[14px] sm:text-[14.5px] leading-relaxed text-[#4B5563]">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});

FAQItem.displayName = 'FAQItem';

export default FAQItem;

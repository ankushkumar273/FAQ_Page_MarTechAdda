import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function ContactPage({ onNavigate }) {
  return (
    <div className="min-h-screen bg-[#F3F7F6] flex flex-col font-sans">
      {/* Header - passing navigation callback */}
      <Header onNavigate={onNavigate} currentView="contact" />

      {/* Main Content */}
      <main className="flex-grow pb-20">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 pt-16 pb-12">
          <div className="inline-block bg-[#EAF6F5] text-[#006865] text-[11px] font-bold tracking-widest uppercase px-3.5 py-1 rounded-full mb-6">
            Contact & Support
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            We're Here to Help You <span className="text-[#006865]">Scale.</span>
          </h1>
          <p className="text-gray-500 text-[15px] md:text-[16px] max-w-2xl mx-auto leading-relaxed">
            Whether you're looking for expert talent, seeking partnership opportunities,
            or need technical assistance, our team is ready to assist.
          </p>
        </div>

        {/* Info Cards Grid */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Card 1: General Support */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#F0FAF9] flex items-center justify-center text-[#006865] mb-6">
                {/* Headset Icon */}
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                </svg>
              </div>
              <h3 className="text-gray-900 font-extrabold text-[18px] mb-3">General Support</h3>
              <p className="text-gray-500 text-[13.5px] leading-relaxed mb-6">
                Need help with your account or finding an expert? Our support team is active and ready.
              </p>
            </div>
            <a
              href="mailto:support@martechadda.com"
              className="inline-flex items-center gap-2 text-[#006865] hover:text-[#005c59] text-[13.5px] font-bold transition-colors"
            >
              support@martechadda.com
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </a>
          </div>

          {/* Card 2: Business & Partnerships */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#FFF5F2] flex items-center justify-center text-[#FF6B4A] mb-6">
                {/* Handshake Icon */}
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
              </div>
              <h3 className="text-gray-900 font-extrabold text-[18px] mb-3">Business & Partnerships</h3>
              <p className="text-gray-500 text-[13.5px] leading-relaxed mb-6">
                Interested in enterprise solutions or strategic alliances? Let's discuss high-level alignment.
              </p>
            </div>
            <a
              href="mailto:business@martechadda.com"
              className="inline-flex items-center gap-2 text-[#FF6B4A] hover:text-[#e05333] text-[13.5px] font-bold transition-colors"
            >
              business@martechadda.com
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </a>
          </div>

          {/* Card 3: Availability */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#EEF2F6] flex items-center justify-center text-gray-600 mb-6">
                {/* Clock Icon */}
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-gray-900 font-extrabold text-[18px] mb-3">Availability</h3>
              <p className="text-gray-500 text-[13.5px] leading-relaxed mb-6">
                Our primary operations follow standard business hours for the region.
              </p>
            </div>
            <div className="border-t border-gray-100 pt-4 flex flex-col gap-1 text-[13px] text-gray-700">
              <span className="font-bold text-gray-900">Mon - Fri: 9:00 AM – 6:00 PM IST</span>
              <span className="text-gray-400">Mumbai Metropolitan Region (MMR)</span>
            </div>
          </div>
        </div>

        {/* CTA Banner: Join the Community */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-20">
          <div className="bg-[#121214] rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden relative shadow-lg">
            {/* Left Content */}
            <div>
              <h3 className="text-white font-extrabold text-xl md:text-2xl mb-2">Join the Community</h3>
              <p className="text-gray-400 text-[13.5px]">
                Stay updated with the latest in MarTech talent trends and platform updates.
              </p>
            </div>

            {/* Right side icons and button */}
            <div className="flex items-center gap-6 self-start md:self-auto flex-wrap">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#1C1C1E] border border-gray-800 flex items-center justify-center text-gray-300">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 10.742l8.99 4.496m0 0l-8.99 4.498m8.99-4.496l-8.99-4.498m13.483-3.486L12 12m0 0L4.517 7.258M12 12v9.75" />
                  </svg>
                </span>
                <span className="w-10 h-10 rounded-full bg-[#1C1C1E] border border-gray-800 flex items-center justify-center text-gray-300">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <span className="w-10 h-10 rounded-full bg-[#1C1C1E] border border-gray-800 flex items-center justify-center text-gray-300">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101" />
                  </svg>
                </span>
              </div>
              <button
                type="button"
                className="bg-[#FF6B4A] hover:bg-[#e05333] text-white text-[13.5px] sm:text-[14px] font-bold px-6 py-3 rounded-lg transition-colors shadow-sm"
              >
                Follow on LinkedIn
              </button>
            </div>
          </div>
        </div>

        {/* Quick Solutions Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-center text-2xl font-extrabold text-gray-900 mb-10">Quick Solutions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {/* Quick Solution 1 */}
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-[#F0FAF9] flex items-center justify-center text-[#006865] flex-shrink-0 mt-0.5">
                <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-[15px] text-gray-900 mb-1.5">How do I verify my profile?</h4>
                <p className="text-gray-500 text-[13px] leading-relaxed">
                  Experts go through a 4-step manual review process by our vetting committee.
                </p>
              </div>
            </div>

            {/* Quick Solution 2 */}
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-[#F0FAF9] flex items-center justify-center text-[#006865] flex-shrink-0 mt-0.5">
                <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.22.22a9 9 0 0012.728 0l.22-.22m-13.168-3.964l.22.22a9 9 0 0012.728 0l.22-.22M6.75 12h10.5" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-[15px] text-gray-900 mb-1.5">Are there any hiring fees?</h4>
                <p className="text-gray-500 text-[13px] leading-relaxed">
                  Discovery is neutral and free; we offer transparent success-based alignment models.
                </p>
              </div>
            </div>
          </div>

          {/* View all FAQ link */}
          <div className="text-center mt-12">
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="inline-flex items-center gap-1.5 text-[#006865] hover:text-[#005c59] font-bold text-[14px] underline transition-all focus:outline-none"
            >
              View all FAQ's
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

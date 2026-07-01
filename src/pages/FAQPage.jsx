import React, { useState } from 'react';
import Header from '../components/Header';
import CategorySidebar from '../components/CategorySidebar';
import FAQAccordion from '../components/FAQAccordion';
import Footer from '../components/Footer';
import SearchInput from '../components/SearchInput';
import { faqCategories } from '../data/faqData';



export default function FAQPage({ onNavigate }) {
  // Category state
  const [activeCategoryId, setActiveCategoryId] = useState('general');

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSearchCategoryId, setSelectedSearchCategoryId] = useState('all');

  // Support form state
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');

  // 1. Gather all questions from all categories, tagging them with category details
  const allQuestions = faqCategories.flatMap((category) =>
    category.questions.map((q) => ({
      ...q,
      categoryId: category.id,
      categoryName: category.name,
    }))
  );

  // 2. Perform local instant search filtering (case-insensitive keywords search)
  const searchKeywords = searchQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const searchResults = allQuestions.filter((q) => {
    if (searchKeywords.length === 0) return false;
    const searchableText = [
      q.question,
      typeof q.answer === 'string'
        ? q.answer
        : `${q.answer.intro} ${q.answer.verificationProcess?.content || ''} ${q.answer.outro || ''}`
    ].join(' ').toLowerCase();

    return searchKeywords.every((kw) => searchableText.includes(kw));
  });

  // 3. Group and count results by category for the search sidebar
  const searchCategoryCounts = searchResults.reduce((acc, q) => {
    acc[q.categoryId] = (acc[q.categoryId] || 0) + 1;
    return acc;
  }, {});

  const searchCategories = faqCategories
    .filter((c) => searchCategoryCounts[c.id] > 0)
    .map((c) => ({
      id: c.id,
      name: c.name,
      count: searchCategoryCounts[c.id],
    }));

  // 4. Filter search results based on the sidebar selection
  const filteredSearchResults =
    selectedSearchCategoryId === 'all'
      ? searchResults
      : searchResults.filter((q) => q.categoryId === selectedSearchCategoryId);

  // Handle category active selection
  const handleSelectCategory = (id) => {
    setActiveCategoryId(id);
  };

  // Handle search value change
  const handleSearchChange = (val) => {
    setSearchQuery(val);
    setSelectedSearchCategoryId('all'); // Reset search category filter on new queries
  };

  // Handle search clear
  const handleSearchClear = () => {
    setSearchQuery('');
    setSelectedSearchCategoryId('all');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const handleResetForm = () => {
    setFormSubmitted(false);
    setFormName('');
    setFormEmail('');
    setFormMessage('');
  };

  // Determine current active questions to show when not searching
  const activeCategory = faqCategories.find((c) => c.id === activeCategoryId) || faqCategories[0];
  const activeQuestions = activeCategory.questions;

  const isSearching = searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-[#F4FFFD] to-[#EEF9FF] flex flex-col font-sans relative overflow-hidden">
      {/* Header */}
      <Header onNavigate={onNavigate} currentView="faq" />

      {/* Main Content Area */}
      <main className="flex-grow relative">
        {/* Premium Background Blurry Accent Spheres (Teal, Green, Orange) */}
        <div className="absolute top-[-5%] left-[5%] w-[380px] h-[380px] rounded-full bg-[#0F766E] opacity-[0.04] blur-[110px] pointer-events-none -z-10" />
        <div className="absolute top-[-10%] right-[5%] w-[420px] h-[420px] rounded-full bg-[#14B8A6] opacity-[0.03] blur-[120px] pointer-events-none -z-10" />
        <div className="absolute top-[12%] left-[45%] -translate-x-1/2 w-[320px] h-[320px] rounded-full bg-[#F97316] opacity-[0.02] blur-[95px] pointer-events-none -z-10" />

        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 pt-16 pb-6 relative z-10">
          {/* Decorative Dotted Grid (Left Side) */}
          <div className="absolute left-[-15px] xl:left-[-60px] top-1/2 -translate-y-1/2 w-28 h-28 opacity-[0.06] pointer-events-none hidden lg:block -z-10 text-[#006865]">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="hero-dots-decor" width="16" height="16" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="2" fill="currentColor" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hero-dots-decor)" />
            </svg>
          </div>

          {/* Decorative Overlapping Rings (Right Side) */}
          <div className="absolute right-[-15px] xl:right-[-60px] top-1/2 -translate-y-1/2 w-36 h-36 opacity-[0.06] pointer-events-none hidden lg:block -z-10">
            <svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              {/* Green Ring */}
              <circle cx="90" cy="150" r="70" stroke="#35D0A4" strokeWidth="16" fill="none" />
              {/* Teal Ring */}
              <circle cx="150" cy="90" r="70" stroke="#0F766E" strokeWidth="16" fill="none" />
              {/* Orange Ring */}
              <circle cx="150" cy="150" r="70" stroke="#F97316" strokeWidth="16" fill="none" />
            </svg>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center bg-[#EBF5F4] border border-[#0F766E]/10 text-[#0F766E] text-[10px] sm:text-[10.5px] font-extrabold tracking-widest uppercase px-3.5 py-1.5 rounded-full mb-6 shadow-sm shadow-[#0F766E]/5">
            HELP CENTER
          </div>

          {/* Heading */}
          <h1 className="text-[32px] md:text-[40px] font-extrabold text-slate-900 tracking-[-0.02em] mb-5 leading-[1.2] font-sans">
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-[#0F766E] via-[#14B8A6] to-[#F97316] bg-clip-text text-transparent inline-block">
              Questions
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-gray-500/90 text-[15px] sm:text-[16px] max-w-2xl mx-auto leading-relaxed font-medium">
            Everything you need to know about finding, hiring, and working with verified
            marketing specialists on MarTechAdda.
          </p>
        </div>

        {/* Search Input Bar */}
        <SearchInput
          value={searchQuery}
          onChange={handleSearchChange}
          onClear={handleSearchClear}
        />

        {/* Sidebar & Accordion Section */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-10 flex flex-col md:flex-row gap-6 items-start w-full">
          {isSearching ? (
            /* Search Mode: Display search sidebar and results list */
            <>
              {/* Search Sidebar (Aligned with CategorySidebar.jsx) */}
              <div className="w-full md:w-60 flex-shrink-0">
                <div className="bg-white border border-gray-200/50 rounded-[20px] p-4.5 shadow-[0_10px_35px_rgba(0,104,101,0.02)] sticky top-24">
                  <h3 className="text-[11px] font-extrabold text-gray-400 uppercase tracking-widest mb-4.5 px-2.5 select-none">
                    Matching Categories
                  </h3>
                  <div className="flex flex-row md:flex-col gap-2.5 overflow-x-auto md:overflow-y-auto md:max-h-[460px] no-scrollbar pb-3 md:pb-0 scroll-smooth">
                    {/* All Results tab */}
                    <button
                      type="button"
                      onClick={() => setSelectedSearchCategoryId('all')}
                      className={`flex-shrink-0 md:w-full flex items-center justify-between text-left pl-5.5 pr-4 py-3 rounded-xl text-[13.5px] transition-all duration-200 cursor-pointer focus:outline-none hover:translate-x-0.5 active:scale-[0.99] ${
                        selectedSearchCategoryId === 'all'
                          ? 'bg-[#006865] text-white font-bold shadow-sm shadow-[#006865]/10'
                          : 'text-gray-600 bg-white hover:bg-[#F0FAF9]/70 hover:text-[#006865] border border-transparent font-semibold'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="tracking-tight py-0.5 font-sans">All Results</span>
                        {selectedSearchCategoryId === 'all' && (
                          <svg
                            className="w-3.5 h-3.5 text-white flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                          </svg>
                        )}
                      </div>
                      <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-extrabold ${
                        selectedSearchCategoryId === 'all' ? 'bg-[#005c59] text-white' : 'bg-gray-100 text-gray-500'
                      }`}>
                        {searchResults.length}
                      </span>
                    </button>

                    {/* Filtered categories list */}
                    {searchCategories.map((c) => {
                      const isActive = selectedSearchCategoryId === c.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setSelectedSearchCategoryId(c.id)}
                          className={`flex-shrink-0 md:w-full flex items-center justify-between text-left pl-5.5 pr-4 py-3 rounded-xl text-[13.5px] transition-all duration-200 cursor-pointer focus:outline-none hover:translate-x-0.5 active:scale-[0.99] ${
                            isActive
                              ? 'bg-[#006865] text-white font-bold shadow-sm shadow-[#006865]/10'
                              : 'text-gray-700 bg-white hover:bg-[#F0FAF9]/70 hover:text-[#006865] border border-transparent font-semibold'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="tracking-tight py-0.5 font-sans">{c.name}</span>
                            {isActive && (
                              <svg
                                className="w-3.5 h-3.5 text-white flex-shrink-0"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                              </svg>
                            )}
                          </div>
                          <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-extrabold ${
                            isActive ? 'bg-[#005c59] text-white' : 'bg-gray-100 text-gray-500'
                          }`}>
                            {c.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Search Results Display */}
              {searchResults.length > 0 ? (
                <FAQAccordion questions={filteredSearchResults} />
              ) : (
                /* Empty Search State Card */
                <div className="flex-grow bg-white border border-gray-200/50 rounded-[20px] p-10 shadow-[0_8px_30px_rgb(0,0,0,0.015)] text-center flex flex-col items-center justify-center min-h-[350px] w-full">
                  <div className="w-16 h-16 rounded-full bg-[#FFF5F2] text-[#FF6B4A] flex items-center justify-center mb-6">
                    {/* Search Off Icon */}
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <h3 className="text-gray-900 font-extrabold text-[18px] mb-2">No matches found</h3>
                  <p className="text-gray-500 text-[14px] max-w-sm leading-relaxed mb-6">
                    We couldn't find any questions matching "{searchQuery}". Try using simpler keywords or browse categories.
                  </p>
                  <button
                    type="button"
                    onClick={() => document.getElementById('support-section')?.scrollIntoView({ behavior: 'smooth' })}
                    className="inline-flex items-center gap-2 bg-[#006865] hover:bg-[#005c59] text-white text-[13.5px] font-bold px-6 py-3 rounded-xl shadow-sm hover:shadow-md cursor-pointer focus:outline-none hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                  >
                    Contact Support Team
                  </button>
                </div>
              )}
            </>
          ) : (
            /* Normal Browse Mode: Display Category Sidebar & standard category Accordion */
            <>
              <CategorySidebar
                activeCategoryId={activeCategoryId}
                onSelectCategory={handleSelectCategory}
              />
              <FAQAccordion questions={activeQuestions} />
            </>
          )}
        </div>

        {/* Connect with Support Section (Trustworthy Support Card & Form) */}
        <div id="support-section" className="max-w-5xl mx-auto px-4 sm:px-6 pb-12">
          <div className="relative bg-[#121214] rounded-2xl p-5 sm:p-6 md:p-7 overflow-hidden shadow-lg border border-white/5">
            {/* Dotted Grid Background Accent */}
            <div className="absolute inset-0 opacity-[0.07] pointer-events-none">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="dotted-grid-form" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="3" cy="3" r="1.5" fill="currentColor" className="text-white" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#dotted-grid-form)" />
              </svg>
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-center">
              {/* Left Column: Trust details & Quick Contact */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="inline-flex w-fit items-center bg-white/5 text-[#35D0A4] text-[9px] font-extrabold tracking-widest uppercase px-2.5 py-0.5 rounded-full mb-2.5 border border-[#35D0A4]/15">
                  Connect with Support
                </div>
                <h3 className="text-white font-bold text-lg md:text-xl mb-1.5 tracking-tight leading-snug">
                  Still have questions?
                </h3>
                <p className="text-gray-400 text-[12.5px] sm:text-[13px] leading-snug mb-4 max-w-sm">
                  Our team replies within <strong className="text-gray-300 font-semibold">24 business hours</strong>.
                  Reach out directly or send a quick message.
                </p>

                {/* Direct Contacts Block */}
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5 sm:gap-3 border-t border-white/10 pt-3.5">
                  {/* Phone */}
                  <a
                    href="tel:+912245678900"
                    className="flex items-center gap-2.5 group text-gray-300 hover:text-white transition-colors min-w-0"
                  >
                    <div className="w-8 h-8 shrink-0 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 group-hover:bg-[#006865]/10 group-hover:border-[#006865]/35 transition-all">
                      <svg className="w-4 h-4 text-gray-400 group-hover:text-[#35D0A4] transition-colors" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.802-5.14-4.118-6.944-6.94l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wide">Call</div>
                      <div className="text-[13px] font-semibold truncate">+91 22 4567 8900</div>
                    </div>
                  </a>

                  {/* Email */}
                  <a
                    href="mailto:support@martechadda.com"
                    className="flex items-center gap-2.5 group text-gray-300 hover:text-white transition-colors min-w-0"
                  >
                    <div className="w-8 h-8 shrink-0 rounded-lg bg-white/5 flex items-center justify-center border border-white/5 group-hover:bg-[#006865]/10 group-hover:border-[#006865]/35 transition-all">
                      <svg className="w-4 h-4 text-gray-400 group-hover:text-[#35D0A4] transition-colors" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wide">Email</div>
                      <div className="text-[13px] font-semibold truncate">support@martechadda.com</div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Right Column: Dynamic Form */}
              <div className="lg:col-span-7 bg-white/[0.04] border border-white/10 rounded-xl p-4 md:p-5 w-full relative ring-1 ring-inset ring-white/[0.03]">
                {formSubmitted ? (
                  /* Success State */
                  <div className="flex flex-col items-center justify-center text-center py-5">
                    <div className="w-11 h-11 rounded-full bg-[#35D0A4]/10 text-[#35D0A4] flex items-center justify-center mb-3 border border-[#35D0A4]/25 shadow-[0_0_0_4px_rgba(53,208,164,0.08)]">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <h4 className="text-white font-semibold text-[15px] mb-1">Message sent</h4>
                    <p className="text-gray-400 text-[12.5px] max-w-xs leading-snug mb-3">
                      Thanks, <strong className="text-gray-300 font-medium">{formName}</strong>. We&apos;ll reply shortly.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="text-[12.5px] text-[#35D0A4] hover:text-[#2bc598] font-semibold rounded-md px-2 py-1 hover:bg-[#35D0A4]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D0A4]/30 transition-all cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  /* Form Fields Input State */
                  <form onSubmit={handleFormSubmit} className="flex flex-col gap-3">
                    <div className="pb-2 border-b border-white/[0.06]">
                      <h4 className="text-white text-[13px] font-semibold tracking-tight">Send a message</h4>
                      <p className="text-gray-500 text-[11px] mt-0.5 leading-snug">
                        Share a few details and our support team will follow up promptly.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {/* Name input */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="name-input" className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                          Full Name
                        </label>
                        <input
                          id="name-input"
                          type="text"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="John Doe"
                          className="h-9 bg-white/[0.04] border border-white/10 rounded-lg px-3 text-[13px] text-white placeholder:text-gray-500/80 outline-none transition-all duration-200 hover:border-white/20 hover:bg-white/[0.06] focus:border-[#FF6B4A]/55 focus:bg-white/[0.07] focus:ring-2 focus:ring-[#FF6B4A]/15 font-medium"
                        />
                      </div>

                      {/* Email input */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="email-input" className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                          Work Email
                        </label>
                        <input
                          id="email-input"
                          type="email"
                          required
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          placeholder="john@company.com"
                          className="h-9 bg-white/[0.04] border border-white/10 rounded-lg px-3 text-[13px] text-white placeholder:text-gray-500/80 outline-none transition-all duration-200 hover:border-white/20 hover:bg-white/[0.06] focus:border-[#FF6B4A]/55 focus:bg-white/[0.07] focus:ring-2 focus:ring-[#FF6B4A]/15 font-medium"
                        />
                      </div>
                    </div>

                    {/* Message textarea */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message-input" className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        How can we help?
                      </label>
                      <textarea
                        id="message-input"
                        required
                        rows="2"
                        value={formMessage}
                        onChange={(e) => setFormMessage(e.target.value)}
                        placeholder="Describe your issue or question..."
                        className="min-h-[4.5rem] bg-white/[0.04] border border-white/10 rounded-lg px-3 py-2 text-[13px] text-white placeholder:text-gray-500/80 outline-none transition-all duration-200 hover:border-white/20 hover:bg-white/[0.06] focus:border-[#FF6B4A]/55 focus:bg-white/[0.07] focus:ring-2 focus:ring-[#FF6B4A]/15 font-medium resize-none leading-snug"
                      />
                    </div>

                    {/* Submit row */}
                    <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5 pt-0.5">
                      <p className="flex items-center gap-1.5 text-[10.5px] text-gray-500 leading-snug">
                        <svg className="w-3.5 h-3.5 shrink-0 text-[#35D0A4]/80" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0V10.5m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                        </svg>
                        Secure &amp; confidential — we never share your details.
                      </p>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-1.5 shrink-0 bg-[#FF6B4A] hover:bg-[#e05333] text-white text-[12.5px] font-bold px-5 py-2 rounded-lg transition-all duration-200 shadow-[0_2px_10px_rgba(255,107,74,0.22)] hover:shadow-[0_4px_14px_rgba(255,107,74,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B4A]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121214] hover:-translate-y-px active:translate-y-0 cursor-pointer"
                      >
                        Send Message
                        <svg className="w-3.5 h-3.5 opacity-90" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                        </svg>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

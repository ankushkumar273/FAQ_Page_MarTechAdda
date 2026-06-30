import React, { useState } from 'react';
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';

function App() {
  // Simple state routing: 'faq' (Screenshot 1) or 'contact' (Screenshot 4)
  const [view, setView] = useState('faq');

  const handleNavigate = (newView) => {
    setView(newView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {view === 'faq' && <FAQPage onNavigate={handleNavigate} />}
      {view === 'contact' && <ContactPage onNavigate={handleNavigate} />}
    </>
  );
}

export default App;

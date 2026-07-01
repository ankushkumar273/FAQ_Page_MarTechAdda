import React, { useState, useCallback, useEffect } from 'react';
import FAQItem from './FAQItem';

export default function FAQAccordion({ questions }) {
  // Track the open question ID.
  const [openId, setOpenId] = useState(null);

  // Sync openId (open the first item by default) when the category / questions list changes.
  useEffect(() => {
    if (questions && questions.length > 0) {
      setOpenId(questions[0].id);
    } else {
      setOpenId(null);
    }
  }, [questions]);

  // Stable toggle handler
  const handleToggle = useCallback((id) => {
    setOpenId((prevOpenId) => (prevOpenId === id ? null : id));
  }, []);

  return (
    <div className="flex-1 flex flex-col gap-3.5 w-full">
      {questions && questions.length > 0 ? (
        questions.map((item) => (
          <FAQItem
            key={item.id}
            item={item}
            isOpen={openId === item.id}
            onToggle={handleToggle}
          />
        ))
      ) : (
        <div className="bg-white border border-gray-200/50 rounded-[20px] p-12 text-center shadow-[0_8px_30px_rgba(0,104,101,0.015)]">
          <p className="text-gray-400 text-[14px] font-bold">
            No questions found in this category.
          </p>
        </div>
      )}
    </div>
  );
}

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
    <div className="flex-1 bg-white border border-gray-200/50 rounded-[20px] p-5 sm:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.015)] w-full">
      <div className="flex flex-col">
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
          <p className="text-gray-400 text-center py-12 text-[14px]">
            No questions found in this category.
          </p>
        )}
      </div>
    </div>
  );
}

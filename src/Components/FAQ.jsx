import React, { useState } from 'react';
import './FAQ.css';

const faqs = [
  {
    question: "How can I contact customer care?",
    answer: "You can contact us via the Customer Care page or email support@myshop.com.",
  },
  {
    question: "How long does shipping take?",
    answer: "Shipping typically takes 3-5 business days depending on your location.",
  },
  {
    question: "Can I return a product?",
    answer: "Yes, you can return a product within 7 days of delivery.",
  },
  {
    question: "Is my payment information secure?",
    answer: "Yes, all transactions are secured using 256-bit SSL encryption.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-container">
      <h2>Frequently Asked Questions</h2>
      {faqs.map((item, index) => (
        <div
          key={index}
          className={`faq-item ${openIndex === index ? 'open' : ''}`}
          onClick={() => toggleFAQ(index)}
        >
          <div className="faq-question">{item.question}</div>
          {openIndex === index && <div className="faq-answer">{item.answer}</div>}
        </div>
      ))}
    </div>
  );
};

export default FAQ;

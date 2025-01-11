"use client";

import React from "react";
import "./FAQstyle.css";

export interface FAQItem {
  question: string;
  answer: string;
  open: boolean;
}

interface FAQAssistProps {
  faq: FAQItem;
  index: number;
  toggleFAQ: (index: number) => void;
}

const FAQassist = ({
  faq,
  index,
  toggleFAQ,
}: FAQAssistProps): React.JSX.Element => {
  return (
    <div
      className={"faq " + (faq.open ? "open" : "")}
      onClick={() => toggleFAQ(index)}
    >
      <div className="faq-question text-[14px] md:text-[20px]">
        {faq.question}
      </div>
      <div className="faq-answer">{faq.answer}</div>
    </div>
  );
};

export default FAQassist;

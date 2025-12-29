"use client";

import React, { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What is PUB Connector?",
    answer:
      "PUB Connector is an online mentorship directory for Pundra University that connects current students with experienced seniors and alumni across software engineering, design, data, and management.",
  },
  {
    question: "How can PUB Connector benefit me?",
    answer:
      "You can search seniors by industry or skill, explore verified learning tracks, and browse fresh internships and junior roles curated for university students.",
  },
  {
    question: "How do I contact seniors on PUB Connector?",
    answer:
      "Each senior profile lists verified contact channels—LinkedIn, Email, and WhatsApp—so you can reach out politely with your specific career or academic question.",
  },
  {
    question: "How can I contribute as a senior or alumni?",
    answer:
      "Head to the Join Community page and submit your skills, industry, and background. Once approved by our admin team, your profile will be listed to help juniors.",
  },
];

export default function FAQ(): React.JSX.Element {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="max-w-4xl mx-auto px-6 pb-20">
      <div className="text-center mb-10">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
          Questions &amp; Answers
        </span>
        <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 mt-2">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
              >
                <span className="text-sm sm:text-base">{item.question}</span>
                <FiChevronDown
                  className={`text-slate-500 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-blue-600" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

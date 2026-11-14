import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Accordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(prev => (prev === idx ? null : idx));
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="space-y-3.5 max-w-3xl mx-auto">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const answerId = `faq-answer-${idx}`;
        const questionId = `faq-question-${idx}`;

        return (
          <div
            key={idx}
            className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
              isOpen
                ? 'bg-invity-cream-card border-invity-navy/40 shadow-invity-soft'
                : 'bg-invity-cream-card/80 hover:bg-invity-cream-card border-invity-border'
            }`}
          >
            <button
              id={questionId}
              type="button"
              onClick={() => toggle(idx)}
              className="w-full px-5 py-4 sm:px-6 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30"
              aria-expanded={isOpen}
              aria-controls={answerId}
            >
              <span className={`font-serif text-base sm:text-lg font-medium tracking-tight transition-colors ${
                isOpen ? 'text-invity-navy font-semibold' : 'text-invity-navy hover:text-black'
              }`}>
                {item.q}
              </span>
              <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                isOpen ? 'bg-invity-navy text-invity-cream rotate-180' : 'bg-invity-cream-secondary text-invity-navy'
              }`}>
                <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
              </div>
            </button>

            <div
              id={answerId}
              role="region"
              aria-labelledby={questionId}
              className={`transition-all duration-300 ease-in-out px-5 sm:px-6 ${
                isOpen ? 'max-h-96 pb-5 sm:pb-6 opacity-100' : 'max-h-0 pb-0 opacity-0 pointer-events-none'
              }`}
            >
              <div className="pt-2 border-t border-invity-border/60 text-xs sm:text-sm text-invity-text-muted leading-relaxed">
                {item.a}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

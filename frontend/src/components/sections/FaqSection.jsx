import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HelpCircle, Sparkles } from 'lucide-react';
import Accordion from '../ui/Accordion';
import useTranslation from '../../hooks/useTranslation';

export default function FaqSection() {
  const { t, currentLang } = useTranslation();
  const navigate = useNavigate();

  // Retrieve translated FAQ items
  const faqItems = t('faq.items');
  const items = Array.isArray(faqItems) ? faqItems : [];

  const contactPrompt = currentLang === 'ru'
    ? 'Не нашли ответ на свой вопрос?'
    : currentLang === 'en'
    ? 'Did not find the answer to your question?'
    : 'Չգտա՞ք Ձեր հարցի պատասխանը։';

  const handleContactClick = () => {
    const el = document.getElementById('contact');
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 75;
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else {
      navigate('/contact');
    }
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-invity-cream-secondary/35 relative border-t border-invity-border/60">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-invity-text-muted mb-2.5 block">
            {t('faq.badge')}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-invity-navy tracking-tight">
            {t('faq.title')}
          </h2>

          <p className="mt-3.5 text-sm sm:text-base text-invity-text-muted leading-relaxed">
            {t('faq.subtitle')}
          </p>
        </div>

        {/* Accordion List */}
        <Accordion items={items} />

        {/* Extra Prompt */}
        <div className="mt-12 text-center">
          <p className="text-xs sm:text-sm text-invity-text-muted">
            {contactPrompt}{' '}
            <button
              type="button"
              onClick={handleContactClick}
              className="text-invity-navy font-semibold underline underline-offset-4 hover:text-black cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30 rounded"
            >
              {t('nav.contact')}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}

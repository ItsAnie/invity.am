import React from 'react';
import ContactSection from '../components/sections/ContactSection';
import FaqSection from '../components/sections/FaqSection';

export default function ContactPage() {
  return (
    <div className="pt-24 md:pt-28 min-h-screen bg-invity-cream">
      <ContactSection />
      <FaqSection />
    </div>
  );
}

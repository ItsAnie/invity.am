import React from 'react';
import { Sparkles } from 'lucide-react';
import pricingData from '../../data/pricing';
import PricingCard from '../ui/PricingCard';
import useTranslation from '../../hooks/useTranslation';

export default function PricingSection({ onSelectPackage }) {
  const { t } = useTranslation();

  return (
    <section id="pricing" className="py-20 md:py-28 bg-invity-cream relative border-t border-invity-border/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-invity-text-muted mb-2.5 block">
            {t('pricing.badge')}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-invity-navy tracking-tight">
            {t('pricing.title')}
          </h2>

          <p className="mt-3.5 text-sm sm:text-base text-invity-text-muted leading-relaxed">
            {t('pricing.subtitle')}
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-8 max-w-6xl mx-auto items-stretch">
          {pricingData.map((pkg) => (
            <PricingCard
              key={pkg.id}
              packageData={pkg}
              onSelect={onSelectPackage}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

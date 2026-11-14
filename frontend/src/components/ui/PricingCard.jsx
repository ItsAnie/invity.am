import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import useTranslation from '../../hooks/useTranslation';

export default function PricingCard({ packageData, onSelect }) {
  const { t } = useTranslation();

  if (!packageData) return null;

  const key = packageData.key;
  const name = t(`pricing.packages.${key}.name`);
  const price = t(`pricing.packages.${key}.price`);
  const desc = t(`pricing.packages.${key}.desc`);
  const features = t(`pricing.packages.${key}.features`);
  const featuresList = Array.isArray(features) ? features : [];

  const isPopular = packageData.popular;
  const isBespoke = packageData.bespoke;
  const isEconom = packageData.econom;

  return (
    <div
      className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
        isPopular
          ? 'bg-invity-cream-card border-2 border-invity-navy shadow-invity-card md:-translate-y-2'
          : 'bg-invity-cream-card border border-invity-border shadow-invity-soft hover:shadow-invity-card hover:-translate-y-1'
      }`}
    >
      {/* Featured Ribbon / Badge */}
      {isEconom && (
        <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2">
          <span className="inline-flex items-center bg-invity-cream-secondary text-invity-navy border border-invity-border text-[10px] uppercase tracking-wider font-semibold px-3 py-1 rounded-full shadow-sm">
            {t('pricing.econom')}
          </span>
        </div>
      )}

      {isPopular && (
        <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2">
          <span className="inline-flex items-center gap-1.5 bg-invity-navy text-invity-cream text-[10px] uppercase tracking-wider font-semibold px-4 py-1 rounded-full shadow-invity-card">
            <Sparkles className="w-3 h-3 text-invity-gold" />
            <span>{t('pricing.popular')}</span>
          </span>
        </div>
      )}

      {isBespoke && (
        <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2">
          <span className="inline-flex items-center bg-invity-cream-secondary text-invity-navy border border-invity-border text-[10px] uppercase tracking-wider font-semibold px-3.5 py-1 rounded-full shadow-sm">
            {t('pricing.bespoke')}
          </span>
        </div>
      )}

      <div>
        {/* Header */}
        <div className="text-center pb-6 border-b border-invity-border/80">
          <h3 className="font-serif text-2xl font-medium tracking-tight text-invity-navy">
            {name}
          </h3>
          <p className="mt-2 text-xs text-invity-text-muted min-h-[36px] leading-relaxed">
            {desc}
          </p>

          <div className="mt-5 flex items-baseline justify-center gap-1.5">
            <span className="font-serif text-4xl sm:text-5xl font-normal text-invity-navy tracking-tight">
              {price}
            </span>
            <span className="text-sm font-medium text-invity-text-muted">֏</span>
          </div>
        </div>

        {/* Features Checklist */}
        <div className="py-6 space-y-3">
          {featuresList.map((feat, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <div
                className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-invity-cream ${
                  isPopular ? 'bg-invity-navy' : 'bg-invity-navy/80'
                }`}
              >
                <Check className="w-2.5 h-2.5 stroke-[2.5]" aria-hidden="true" />
              </div>
              <span className="text-xs sm:text-sm text-invity-navy leading-snug">
                {feat}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Button */}
      <div className="pt-4">
        <button
          type="button"
          onClick={() => onSelect && onSelect(packageData)}
          className={`w-full py-3 px-5 rounded-full text-xs font-medium tracking-wide uppercase transition-all duration-200 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30 ${
            isPopular
              ? 'bg-invity-navy text-invity-cream hover:bg-invity-navy-dark shadow-invity-soft hover:shadow-invity-card'
              : 'border border-invity-border text-invity-navy hover:border-invity-navy hover:bg-invity-cream-secondary'
          }`}
        >
          {t('pricing.cta')}
        </button>
      </div>
    </div>
  );
}

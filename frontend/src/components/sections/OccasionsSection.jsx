import React from 'react';
import { Sparkles } from 'lucide-react';
import occasionsData from '../../data/occasions';
import OccasionCard from '../ui/OccasionCard';
import useTranslation from '../../hooks/useTranslation';

export default function OccasionsSection({ onSelectOccasion }) {
  const { t } = useTranslation();

  return (
    <section id="occasions" className="py-20 md:py-28 bg-invity-cream-secondary/50 relative border-t border-invity-border/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-invity-text-muted mb-2.5 block">
            {t('occasions.badge')}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-invity-navy tracking-tight">
            {t('occasions.title')}
          </h2>

          <p className="mt-3.5 text-sm sm:text-base text-invity-text-muted leading-relaxed">
            {t('occasions.subtitle')}
          </p>
        </div>

        {/* Data-driven Occasions Grid: 5 columns on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {occasionsData.map((occasion) => (
            <OccasionCard
              key={occasion.id}
              occasion={occasion}
              onSelect={onSelectOccasion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

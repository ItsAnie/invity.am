import React from 'react';
import { 
  HeartHandshake, 
  Sparkles, 
  Cake, 
  Flame, 
  Briefcase, 
  ArrowRight
} from 'lucide-react';
import useTranslation from '../../hooks/useTranslation';

const iconMap = {
  HeartHandshake,
  Sparkles,
  Cake,
  Flame,
  Briefcase
};

export default function OccasionCard({ occasion, onSelect }) {
  const { t } = useTranslation();

  if (!occasion) return null;

  const IconComponent = iconMap[occasion.iconName] || Sparkles;
  const title = t(`occasions.items.${occasion.categoryKey}.title`);
  const description = t(`occasions.items.${occasion.categoryKey}.description`);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect && onSelect(occasion.categoryKey);
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect && onSelect(occasion.categoryKey)}
      onKeyDown={handleKeyDown}
      className="group relative bg-invity-cream-card rounded-2xl p-6 border border-invity-border hover:border-invity-navy/60 shadow-invity-soft hover:shadow-invity-card transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden transform hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30 select-none"
      aria-label={`${title} - ${t('catalog.title')}`}
    >
      <div>
        {/* Icon & Category Tag Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="w-11 h-11 rounded-xl bg-invity-cream-secondary flex items-center justify-center text-invity-navy group-hover:bg-invity-navy group-hover:text-invity-cream transition-all duration-200 shadow-sm">
            <IconComponent className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
          </div>
          <span className="text-[10px] uppercase tracking-wider font-semibold text-invity-text-muted px-2.5 py-0.5 rounded-full bg-invity-cream-secondary group-hover:bg-invity-cream-accent transition-colors">
            {occasion.tag}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-serif text-lg font-medium text-invity-navy group-hover:text-black transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="mt-2 text-xs text-invity-text-muted leading-relaxed">
          {description}
        </p>
      </div>

      {/* Footer Link Prompt */}
      <div className="mt-5 pt-3.5 border-t border-invity-border/60 flex items-center justify-between text-xs font-medium text-invity-text-muted group-hover:text-invity-navy transition-colors">
        <span>{t('catalog.title')}</span>
        <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform opacity-70 group-hover:opacity-100" aria-hidden="true" />
      </div>
    </div>
  );
}

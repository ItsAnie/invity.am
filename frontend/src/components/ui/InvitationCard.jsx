import React from 'react';
import { ExternalLink, ShoppingBag, Sparkles } from 'lucide-react';
import useTranslation from '../../hooks/useTranslation';

export default function InvitationCard({ invitation, onOrder, darkTheme = false }) {
  const { t, getLocalized } = useTranslation();

  if (!invitation) return null;

  const title = getLocalized(invitation.title);
  const description = getLocalized(invitation.description);
  const formattedPrice = Number(invitation.price || 0).toLocaleString();

  // Category translation mapping
  const categoryKeys = {
    wedding: 'catalog.filterWedding',
    engagement: 'catalog.filterEngagement',
    birthday: 'catalog.filterBirthday',
    baptism: 'catalog.filterBaptism',
    corporate: 'catalog.filterCorporate'
  };
  const categoryLabel = t(categoryKeys[invitation.category] || 'catalog.filterWedding');

  return (
    <div
      className={`group rounded-2xl overflow-hidden transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1.5 ${
        darkTheme
          ? 'bg-[#29303E] border border-white/10 hover:border-invity-gold/60 shadow-invity-dark hover:shadow-invity-glow'
          : 'bg-invity-cream-card border border-invity-border hover:border-invity-navy/50 shadow-invity-soft hover:shadow-invity-card'
      }`}
    >
      {/* Visual / Preview Container with refined framing */}
      <div className="relative p-2.5 pb-0">
        <div
          className={`relative overflow-hidden rounded-xl aspect-[4/5] flex items-center justify-center ${
            darkTheme ? 'bg-[#1F2430]' : 'bg-invity-cream-secondary/60'
          }`}
        >
          <img
            src={invitation.image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-contain p-2.5 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          
          />

          {/* Category Tag Overlay */}
          {/* <div
            className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold shadow-sm backdrop-blur-md ${
              darkTheme
                ? 'bg-invity-navy/85 border border-white/20 text-invity-cream'
                : 'bg-invity-cream-card/90 border border-invity-border/80 text-invity-navy'
            }`}
          >
            {categoryLabel}
          </div> */}

          {/* Price Tag Overlay */}
          <div
            className={`absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-xs font-semibold shadow-sm backdrop-blur-md ${
              darkTheme
                ? 'bg-invity-gold text-invity-navy'
                : 'bg-invity-navy text-invity-cream'
            }`}
          >
            {formattedPrice} {t('catalog.priceCurrency')}
          </div>
        </div>
      </div>

      {/* Content Details */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between">
        <div>
          <h3
            className={`font-serif text-lg font-medium tracking-tight ${
              darkTheme ? 'text-invity-cream group-hover:text-invity-gold' : 'text-invity-navy'
            } transition-colors`}
          >
            {title}
          </h3>
          <p
            className={`mt-1.5 text-xs leading-relaxed line-clamp-2 ${
              darkTheme ? 'text-invity-text-muted-on-dark' : 'text-invity-text-muted'
            }`}
          >
            {description}
          </p>
        </div>

        {/* Action Buttons */}
        <div
          className={`mt-4 pt-3.5 flex items-center gap-2 ${
            darkTheme ? 'border-t border-white/10' : 'border-t border-invity-border/60'
          }`}
        >
          {/* View Button - opens exact previewUrl in new tab */}
          <a
            href={invitation.previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t('catalog.viewButton')} ${title}`}
            title={t('catalog.demoNotice')}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
              darkTheme
                ? 'border border-white/20 text-invity-cream hover:border-white/50 hover:bg-white/[0.08] focus-visible:ring-white/40'
                : 'border border-invity-border text-invity-navy hover:border-invity-navy hover:bg-invity-cream-secondary focus-visible:ring-invity-navy/30'
            }`}
          >
            <span>{t('catalog.viewButton')}</span>
            <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
          </a>

          {/* Order Button - pre-selects invitation in order form */}
          <button
            type="button"
            onClick={() => onOrder && onOrder(invitation)}
            aria-label={`${t('catalog.orderButton')} ${title}`}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-xs font-medium transition-all duration-200 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
              darkTheme
                ? 'bg-invity-gold text-invity-navy hover:bg-invity-gold-hover font-semibold focus-visible:ring-invity-gold/40'
                : 'bg-invity-navy text-invity-cream hover:bg-invity-navy-dark focus-visible:ring-invity-navy/40'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('catalog.orderButton')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useMemo } from 'react';
import { Search, SlidersHorizontal, RefreshCw, Sparkles } from 'lucide-react';
import invitationsData from '../../data/invitations';
import InvitationCard from '../ui/InvitationCard';
import useTranslation from '../../hooks/useTranslation';
import { fetchInvitations } from '../../services/api';

export default function CatalogSection({ selectedCategory, onCategoryChange, onOrderInvitation, darkSection = false }) {
  const { t, getLocalized } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [invitations, setInvitations] = useState(invitationsData);

  // Exactly 5 categories + All
  const filterTabs = [
    { key: 'all', label: t('catalog.filterAll') },
    { key: 'wedding', label: t('catalog.filterWedding') },
    { key: 'engagement', label: t('catalog.filterEngagement') },
    { key: 'birthday', label: t('catalog.filterBirthday') },
    { key: 'baptism', label: t('catalog.filterBaptism') },
    { key: 'corporate', label: t('catalog.filterCorporate') },
  ];

  // Try fetching fresh data from backend, fallback seamlessly to static data
  useEffect(() => {
    let isMounted = true;

    async function loadBackendData() {
      try {
        const data = await fetchInvitations(
          selectedCategory === 'all' ? '' : selectedCategory
        );

        if (isMounted && Array.isArray(data) && data.length > 0) {
          setInvitations(data);
        }
      } catch (error) {
        // Fallback remains active
      }
    }

    loadBackendData();

    return () => {
      isMounted = false;
    };
  }, [selectedCategory]);

  // Client-side filtering by category and search
  const filteredInvitations = useMemo(() => {
    return invitations.filter((inv) => {
      const matchesCategory =
        !selectedCategory ||
        selectedCategory === 'all' ||
        inv.category.toLowerCase() === selectedCategory.toLowerCase();

      const title = getLocalized(inv.title).toLowerCase();
      const desc = getLocalized(inv.description).toLowerCase();
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || title.includes(q) || desc.includes(q) || inv.category.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [invitations, selectedCategory, searchQuery, getLocalized]);

  return (
    <section
      id="invitations"
      className={`py-20 md:py-28 relative ${
        darkSection
          ? 'bg-[#1E232F] text-invity-cream border-t border-white/10'
          : 'bg-invity-cream text-invity-navy border-t border-invity-border/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span
            className={`text-xs uppercase tracking-[0.2em] font-semibold mb-2.5 block ${
              darkSection ? 'text-invity-gold' : 'text-invity-text-muted'
            }`}
          >
            {t('catalog.badge')}
          </span>
          <h2
            className={`font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight ${
              darkSection ? 'text-invity-cream' : 'text-invity-navy'
            }`}
          >
            {t('catalog.title')}
          </h2>

          <p
            className={`mt-3.5 text-sm sm:text-base leading-relaxed ${
              darkSection ? 'text-invity-text-muted-on-dark' : 'text-invity-text-muted'
            }`}
          >
            {t('catalog.subtitle')}
          </p>
        </div>

        {/* Filter Controls: Search & Category Pills */}
        <div className="space-y-6 mb-12">
          {/* Search Input */}
          <div className="max-w-md mx-auto relative">
            <div
              className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none ${
                darkSection ? 'text-white/40' : 'text-invity-text-muted'
              }`}
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('catalog.searchPlaceholder')}
              aria-label={t('catalog.searchPlaceholder')}
              className={`w-full pl-11 pr-10 py-3 rounded-full text-sm transition-all outline-none shadow-sm focus-visible:ring-2 ${
                darkSection
                  ? 'bg-white/[0.06] border border-white/15 text-invity-cream placeholder-white/40 focus:border-invity-gold focus-visible:ring-invity-gold/40'
                  : 'bg-invity-cream-card border border-invity-border text-invity-navy placeholder-invity-text-muted/60 focus:border-invity-navy focus-visible:ring-invity-navy/30'
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className={`absolute inset-y-0 right-0 pr-4 flex items-center text-xs cursor-pointer focus-visible:outline-none ${
                  darkSection ? 'text-white/50 hover:text-white' : 'text-invity-text-muted hover:text-invity-navy'
                }`}
              >
                ✕
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter invitations by category"
            className="flex items-center justify-start sm:justify-center overflow-x-auto pb-2 scrollbar-none gap-2 px-2"
          >
            {filterTabs.map((tab) => {
              const isActive = (selectedCategory || 'all') === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange && onCategoryChange(tab.key)}
                  className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                    isActive
                      ? darkSection
                        ? 'bg-invity-gold text-invity-navy font-semibold shadow-invity-card'
                        : 'bg-invity-navy text-invity-cream shadow-invity-card font-semibold'
                      : darkSection
                      ? 'bg-white/[0.05] text-white/70 hover:bg-white/[0.1] border border-white/10 hover:text-white'
                      : 'bg-invity-cream-card text-invity-navy hover:bg-invity-cream-secondary border border-invity-border'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Invitation Grid */}
        {filteredInvitations.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredInvitations.map((invitation) => (
              <InvitationCard
                key={invitation.id}
                invitation={invitation}
                onOrder={onOrderInvitation}
                darkTheme={darkSection}
              />
            ))}
          </div>
        ) : (
          <div
            className={`text-center py-16 px-4 rounded-3xl border ${
              darkSection
                ? 'bg-white/[0.03] border-white/10'
                : 'bg-invity-cream-card border-invity-border'
            }`}
          >
            <p className="text-sm text-invity-text-muted">
              {t('catalog.noResults')}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onCategoryChange && onCategoryChange('all');
              }}
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-invity-navy text-invity-cream hover:bg-invity-navy-dark transition-colors cursor-pointer"
            >
              <span>{t('catalog.resetFilter')}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

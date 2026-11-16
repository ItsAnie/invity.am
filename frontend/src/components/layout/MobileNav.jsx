import React, { useState, useEffect } from 'react';
import { X, ArrowRight, ChevronDown } from 'lucide-react';
import Logo from '../ui/Logo';
import LanguageSwitcher from './LanguageSwitcher';
import useTranslation from '../../hooks/useTranslation';

export default function MobileNav({
  isOpen,
  onClose,
  navItems,
  occasionCategories = [],
  onNavigate,
  onOrderClick,
  isItemActive,
  isCategoryActive
}) {
  const { t } = useTranslation();
  const [isInvitationsExpanded, setIsInvitationsExpanded] = useState(true);

  // Lock body scroll and handle Escape key when open
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('nav.openMenu')}
      className="fixed inset-0 z-50 lg:hidden"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-invity-navy/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer: slides in smoothly from right */}
      <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-invity-cream shadow-invity-dark flex flex-col justify-between p-6 z-10 border-l border-invity-border animate-slide-left overflow-y-auto">
        {/* Header */}
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-invity-border/80">
            <Logo size="sm" onClick={() => { onNavigate('/'); onClose(); }} />
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full text-invity-navy hover:bg-invity-cream-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30 cursor-pointer"
              aria-label={t('nav.closeMenu')}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav links */}
          <nav className="mt-6 flex flex-col space-y-1">
            {navItems.map((item) => {
              const active = isItemActive ? isItemActive(item) : false;

              // Expandable Accordion for "Հրավիրատոմսեր"
              if (item.id === 'invitations') {
                return (
                  <div key={item.id} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => setIsInvitationsExpanded((prev) => !prev)}
                      className={`w-full text-left py-3 px-3.5 rounded-xl text-sm font-medium transition-all flex items-center justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30 ${
                        active
                          ? 'bg-invity-navy text-invity-cream font-semibold shadow-sm'
                          : 'text-invity-navy hover:bg-invity-cream-secondary'
                      }`}
                      aria-expanded={isInvitationsExpanded}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isInvitationsExpanded
                            ? 'rotate-180 text-invity-gold'
                            : active
                            ? 'text-invity-cream/70'
                            : 'opacity-40'
                        }`}
                      />
                    </button>

                    {/* Expandable Categories Submenu */}
                    {isInvitationsExpanded && occasionCategories.length > 0 && (
                      <div className="my-1.5 ml-2.5 pl-3 border-l-2 border-invity-border/80 flex flex-col space-y-1">
                        {occasionCategories.map((cat) => {
                          const catActive = isCategoryActive ? isCategoryActive(cat) : false;
                          const IconComp = cat.icon;
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => {
                                onNavigate(cat.path);
                                onClose();
                              }}
                              className={`w-full text-left py-2 px-2.5 rounded-xl text-xs font-medium transition-all flex items-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30 ${
                                catActive
                                  ? 'bg-invity-navy text-invity-cream font-semibold shadow-xs'
                                  : 'text-invity-navy hover:bg-invity-cream-secondary'
                              }`}
                            >
                              <div
                                className={`w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 ${
                                  catActive
                                    ? 'bg-invity-navy-light text-invity-gold'
                                    : 'bg-invity-cream-secondary text-invity-navy'
                                }`}
                              >
                                <IconComp className="w-3.5 h-3.5 stroke-[1.8]" />
                              </div>
                              <span className="truncate">{cat.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.path);
                    onClose();
                  }}
                  className={`w-full text-left py-3 px-3.5 rounded-xl text-sm font-medium transition-all flex items-center justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30 ${
                    active
                      ? 'bg-invity-navy text-invity-cream font-semibold shadow-sm'
                      : 'text-invity-navy hover:bg-invity-cream-secondary'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className={`w-4 h-4 ${active ? 'text-invity-gold' : 'opacity-40'}`} />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer controls: language selector & CTA */}
        <div className="pt-6 border-t border-invity-border/80 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-invity-text-muted font-medium">Language:</span>
            <LanguageSwitcher />
          </div>

          <button
            type="button"
            onClick={() => {
              onOrderClick && onOrderClick();
              onClose();
            }}
            className="w-full py-3 rounded-full text-xs font-medium tracking-wide uppercase bg-invity-navy text-invity-cream hover:bg-invity-navy-dark transition-all shadow-invity-card flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30"
          >
            {t('nav.orderCta')}
          </button>
        </div>
      </div>
    </div>
  );
}
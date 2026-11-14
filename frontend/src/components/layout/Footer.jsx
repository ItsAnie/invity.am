import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUp, Instagram, Send, Phone, MapPin, Sparkles } from 'lucide-react';
import Logo from '../ui/Logo';
import contactConfig from '../../data/contactConfig';
import useTranslation from '../../hooks/useTranslation';

export default function Footer() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/invitations', label: t('nav.invitations') },
    { path: '/occasions', label: t('nav.occasions') },
    { path: '/how-it-works', label: t('nav.howItWorks') },
    { path: '/pricing', label: t('nav.pricing') },
    { path: '/contact', label: t('nav.contact') },
    { path: '/order', label: t('nav.orderCta') },
  ];

  const occasionLinks = [
    { key: 'wedding', label: t('occasions.items.wedding.title') },
    { key: 'engagement', label: t('occasions.items.engagement.title') },
    { key: 'birthday', label: t('occasions.items.birthday.title') },
    { key: 'baptism', label: t('occasions.items.baptism.title') },
    { key: 'corporate', label: t('occasions.items.corporate.title') },
  ];

  return (
    <footer className="bg-[#1C212C] text-invity-cream border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      {/* Delicate background ambient glow */}
      <div
        className="absolute top-0 left-1/4 w-96 h-96 bg-invity-gold/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-10 w-80 h-80 bg-white/[0.02] rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Col 1 & 2: Brand & Description */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="light" size="lg" showSubtitle={true} onClick={scrollToTop} />
            <p className="text-sm text-invity-text-muted-on-dark leading-relaxed max-w-sm pt-2">
              {t('footer.brandDescription')}
            </p>

            {/* Social Media Links */}
            <div className="flex items-center space-x-3 pt-3">
              <a
                href={contactConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-invity-cream hover:text-invity-gold hover:border-invity-gold/60 hover:bg-white/[0.12] transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-gold/40"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              {contactConfig.telegramUrl && (
                <a
                  href={contactConfig.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-invity-cream hover:text-invity-gold hover:border-invity-gold/60 hover:bg-white/[0.12] transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-gold/40"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <h4 className="font-serif text-base font-semibold text-invity-cream mb-4 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-invity-gold" aria-hidden="true" />
              <span>{t('footer.quickLinks')}</span>
            </h4>
            <ul className="space-y-2.5 text-sm text-invity-text-muted-on-dark">
              {navLinks.map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.path)}
                    className="hover:text-invity-cream transition-colors text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-invity-gold/40 rounded"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Occasions */}
          <div>
            <h4 className="font-serif text-base font-semibold text-invity-cream mb-4">
              {t('footer.occasions')}
            </h4>
            <ul className="space-y-2.5 text-sm text-invity-text-muted-on-dark">
              {occasionLinks.map((item) => (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => handleNav(`/invitations?category=${item.key}`)}
                    className="hover:text-invity-cream transition-colors text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-invity-gold/40 rounded"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact Info */}
          <div className="space-y-4">
            <h4 className="font-serif text-base font-semibold text-invity-cream mb-4">
              {t('footer.contactInfo')}
            </h4>
            <div className="space-y-2.5 text-sm text-invity-text-muted-on-dark">
              <a
                href={`tel:${contactConfig.phoneRaw}`}
                className="flex items-center gap-2 hover:text-invity-cream transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-invity-gold/40 rounded"
              >
                <Phone className="w-4 h-4 text-invity-gold flex-shrink-0" aria-hidden="true" />
                <span>{contactConfig.phoneDisplay}</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-invity-gold flex-shrink-0" aria-hidden="true" />
                <span>{contactConfig.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-invity-text-muted-on-dark">
          <div>
            © {new Date().getFullYear()} InvitY. {t('footer.rights')}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label={t('footer.backToTop')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] border border-white/15 hover:border-invity-gold hover:text-invity-cream hover:bg-white/[0.12] transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-gold/40 cursor-pointer"
          >
            <span>{t('footer.backToTop')}</span>
            <ArrowUp className="w-3.5 h-3.5 text-invity-gold" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

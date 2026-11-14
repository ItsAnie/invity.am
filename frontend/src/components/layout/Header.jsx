import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import Logo from '../ui/Logo';
import LanguageSwitcher from './LanguageSwitcher';
import MobileNav from './MobileNav';
import useTranslation from '../../hooks/useTranslation';

export default function Header() {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', path: '/', label: t('nav.home') },
    { id: 'invitations', path: '/invitations', label: t('nav.invitations') },
    { id: 'occasions', path: '/occasions', label: t('nav.occasions') },
    { id: 'how-it-works', path: '/how-it-works', label: t('nav.howItWorks') },
    { id: 'pricing', path: '/pricing', label: t('nav.pricing') },
    { id: 'contact', path: '/contact', label: t('nav.contact') },
  ];

  const handleNavClick = (path) => {
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate(path);
    }
  };

  const isItemActive = (item) => {
    if (item.path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(item.path);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-invity-cream/95 backdrop-blur-md shadow-invity-soft py-2.5 sm:py-3 border-b border-invity-border/80'
            : 'bg-invity-cream/80 backdrop-blur-sm py-3.5 sm:py-4 border-b border-invity-border/40'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between">
          {/* Logo on Left: Official InvitY wordmark */}
          <div className="flex-shrink-0 flex items-center">
            <Logo
              variant="dark"
              size="md"
              showSubtitle={false}
              onClick={() => handleNavClick('/')}
            />
          </div>

          {/* Centered Navigation Links with Animated Active Underline */}
          <nav className="hidden lg:flex items-center space-x-7 xl:space-x-9" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive = isItemActive(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.path)}
                  className={`group relative py-2 text-[13.5px] font-sans font-medium tracking-[0.01em] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30 rounded ${
                    isActive
                      ? 'text-invity-navy font-semibold'
                      : 'text-invity-text-muted hover:text-invity-navy'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span>{item.label}</span>

                  {/* Elegant Underline Indicator (replaces old dot) */}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-invity-navy rounded-full transition-all duration-300 ease-out origin-center ${
                      isActive
                        ? 'scale-x-100 opacity-100'
                        : 'scale-x-0 opacity-0 group-hover:scale-x-75 group-hover:opacity-40'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Side Controls: Dropdown Language Selector & InvitY Navy CTA */}
          <div className="hidden lg:flex items-center space-x-4 xl:space-x-5">
            {/* Elegant Language Dropdown */}
            <LanguageSwitcher />

            {/* InvitY Dark Navy CTA Button */}
            <button
              type="button"
              onClick={() => navigate('/order')}
              className="px-5 py-2.5 rounded-full text-xs font-medium tracking-wide uppercase bg-invity-navy text-invity-cream hover:bg-invity-navy-dark transition-all duration-200 shadow-invity-soft hover:shadow-invity-card cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/40 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              {t('nav.orderCta')}
            </button>
          </div>

          {/* Mobile Right Controls: Language Dropdown + Hamburger */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <LanguageSwitcher />

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 rounded-xl text-invity-navy hover:bg-invity-cream-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30 cursor-pointer"
              aria-label={t('nav.openMenu')}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navItems={navItems}
        onNavigate={handleNavClick}
        onOrderClick={() => {
          setMobileMenuOpen(false);
          navigate('/order');
        }}
        isItemActive={isItemActive}
      />
    </>
  );
}

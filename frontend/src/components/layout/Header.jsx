import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Menu, 
  ChevronDown, 
  ChevronRight, 
  Sparkles, 
  HeartHandshake, 
  Cake, 
  Flame, 
  Briefcase 
} from 'lucide-react';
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
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen]);

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Main navigation items: "Occasions" removed as separate item
  const navItems = [
    { id: 'home', path: '/', label: t('nav.home') },
    { id: 'invitations', path: '/invitations', label: t('nav.invitations') },
    { id: 'how-it-works', path: '/how-it-works', label: t('nav.howItWorks') },
    { id: 'pricing', path: '/pricing', label: t('nav.pricing') },
    { id: 'contact', path: '/contact', label: t('nav.contact') },
  ];

  // Occasion categories for dropdown
  const occasionCategories = [
    {
      id: 'all',
      key: 'all',
      label: t('nav.allInvitations'),
      desc: t('nav.allInvitationsDesc'),
      path: '/invitations',
      icon: Sparkles,
    },
    {
      id: 'wedding',
      key: 'wedding',
      label: t('occasions.items.wedding.title'),
      desc: t('occasions.items.wedding.description'),
      path: '/invitations?category=wedding',
      icon: HeartHandshake,
    },
    {
      id: 'engagement',
      key: 'engagement',
      label: t('occasions.items.engagement.title'),
      desc: t('occasions.items.engagement.description'),
      path: '/invitations?category=engagement',
      icon: Sparkles,
    },
    {
      id: 'birthday',
      key: 'birthday',
      label: t('occasions.items.birthday.title'),
      desc: t('occasions.items.birthday.description'),
      path: '/invitations?category=birthday',
      icon: Cake,
    },
    {
      id: 'baptism',
      key: 'baptism',
      label: t('occasions.items.baptism.title'),
      desc: t('occasions.items.baptism.description'),
      path: '/invitations?category=baptism',
      icon: Flame,
    },
    {
      id: 'corporate',
      key: 'corporate',
      label: t('occasions.items.corporate.title'),
      desc: t('occasions.items.corporate.description'),
      path: '/invitations?category=corporate',
      icon: Briefcase,
    },
  ];

  const handleNavClick = (path) => {
    setDropdownOpen(false);
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate(path);
    }
  };

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 180);
  };

  const handleCategoryClick = (path) => {
    setDropdownOpen(false);
    navigate(path);
  };

  const isItemActive = (item) => {
    if (item.path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(item.path);
  };

  const currentCategory = new URLSearchParams(location.search).get('category');

  const isCategoryActive = (cat) => {
    if (location.pathname !== '/invitations') return false;
    if (cat.key === 'all') return !currentCategory || currentCategory === 'all';
    return currentCategory === cat.key;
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

          {/* Centered Navigation Links with Dropdown Menu for "Հրավիրատոմսեր" */}
          <nav className="hidden lg:flex items-center space-x-7 xl:space-x-9" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive = isItemActive(item);

              // Render Dropdown for "Հրավիրատոմսեր"
              if (item.id === 'invitations') {
                return (
                  <div
                    key={item.id}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((prev) => !prev)}
                      aria-haspopup="true"
                      aria-expanded={dropdownOpen}
                      aria-current={isActive ? 'page' : undefined}
                      className={`group relative py-2 inline-flex items-center gap-1.5 text-[13.5px] font-sans font-medium tracking-[0.01em] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30 rounded ${
                        isActive || dropdownOpen
                          ? 'text-invity-navy font-semibold'
                          : 'text-invity-text-muted hover:text-invity-navy'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          dropdownOpen
                            ? 'rotate-180 text-invity-navy'
                            : 'text-invity-text-muted group-hover:text-invity-navy'
                        }`}
                        aria-hidden="true"
                      />

                      {/* Elegant Underline Indicator */}
                      <span
                        className={`absolute bottom-0 left-0 right-0 h-[2px] bg-invity-navy rounded-full transition-all duration-300 ease-out origin-center ${
                          isActive
                            ? 'scale-x-100 opacity-100'
                            : dropdownOpen
                            ? 'scale-x-75 opacity-60'
                            : 'scale-x-0 opacity-0 group-hover:scale-x-75 group-hover:opacity-40'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Dropdown Menu Panel with smooth animation */}
                    <div
                      className={`absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-80 z-50 transition-all duration-200 ease-out origin-top ${
                        dropdownOpen
                          ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
                          : 'opacity-0 -translate-y-2 scale-95 pointer-events-none'
                      }`}
                      role="menu"
                      aria-label={item.label}
                    >
                      <div className="bg-invity-cream-card rounded-2xl border border-invity-border shadow-elaris-dropdown p-2 overflow-hidden">
                        {/* All Invitations (First Item) */}
                        {occasionCategories.slice(0, 1).map((cat) => {
                          const catActive = isCategoryActive(cat);
                          const IconComp = cat.icon;
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              role="menuitem"
                              onClick={() => handleCategoryClick(cat.path)}
                              className={`w-full p-2.5 rounded-xl text-left flex items-center gap-3 transition-all duration-150 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30 ${
                                catActive
                                  ? 'bg-invity-navy text-invity-cream shadow-sm'
                                  : 'hover:bg-invity-cream-secondary text-invity-navy'
                              }`}
                            >
                              <div
                                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors flex-shrink-0 ${
                                  catActive
                                    ? 'bg-invity-navy-light text-invity-gold'
                                    : 'bg-invity-cream-secondary text-invity-navy group-hover:bg-invity-navy group-hover:text-invity-cream'
                                }`}
                              >
                                <IconComp className="w-4 h-4 stroke-[1.8]" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div
                                  className={`text-[13px] font-medium leading-snug truncate ${
                                    catActive
                                      ? 'text-invity-cream font-semibold'
                                      : 'text-invity-navy group-hover:text-black'
                                  }`}
                                >
                                  {cat.label}
                                </div>
                                {cat.desc && (
                                  <div
                                    className={`text-[11px] truncate ${
                                      catActive
                                        ? 'text-invity-cream/75'
                                        : 'text-invity-text-muted'
                                    }`}
                                  >
                                    {cat.desc}
                                  </div>
                                )}
                              </div>
                              <ChevronRight
                                className={`w-3.5 h-3.5 transition-transform flex-shrink-0 ${
                                  catActive
                                    ? 'text-invity-gold translate-x-0.5'
                                    : 'opacity-30 group-hover:opacity-80 group-hover:translate-x-0.5'
                                }`}
                              />
                            </button>
                          );
                        })}

                        {/* Subtle Divider and Categories Section Label */}
                        <div className="my-1.5 border-t border-invity-border/60 mx-1" />
                        <div className="px-3 pt-0.5 pb-1 text-[10px] uppercase tracking-wider font-semibold text-invity-text-muted select-none">
                          {t('nav.categories')}
                        </div>

                        {/* Occasion Categories */}
                        <div className="space-y-0.5">
                          {occasionCategories.slice(1).map((cat) => {
                            const catActive = isCategoryActive(cat);
                            const IconComp = cat.icon;
                            return (
                              <button
                                key={cat.id}
                                type="button"
                                role="menuitem"
                                onClick={() => handleCategoryClick(cat.path)}
                                className={`w-full p-2.5 rounded-xl text-left flex items-center gap-3 transition-all duration-150 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30 ${
                                  catActive
                                    ? 'bg-invity-navy text-invity-cream shadow-sm'
                                    : 'hover:bg-invity-cream-secondary text-invity-navy'
                                }`}
                              >
                                <div
                                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors flex-shrink-0 ${
                                    catActive
                                      ? 'bg-invity-navy-light text-invity-gold'
                                      : 'bg-invity-cream-secondary text-invity-navy group-hover:bg-invity-navy group-hover:text-invity-cream'
                                  }`}
                                >
                                  <IconComp className="w-4 h-4 stroke-[1.8]" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div
                                    className={`text-[13px] font-medium leading-snug truncate ${
                                      catActive
                                        ? 'text-invity-cream font-semibold'
                                        : 'text-invity-navy group-hover:text-black'
                                    }`}
                                  >
                                    {cat.label}
                                  </div>
                                  {cat.desc && (
                                    <div
                                      className={`text-[11px] truncate ${
                                        catActive
                                          ? 'text-invity-cream/75'
                                          : 'text-invity-text-muted'
                                      }`}
                                    >
                                      {cat.desc}
                                    </div>
                                  )}
                                </div>
                                <ChevronRight
                                  className={`w-3.5 h-3.5 transition-transform flex-shrink-0 ${
                                    catActive
                                      ? 'text-invity-gold translate-x-0.5'
                                      : 'opacity-30 group-hover:opacity-80 group-hover:translate-x-0.5'
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              // Standard Navigation Link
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

                  {/* Elegant Underline Indicator */}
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
        occasionCategories={occasionCategories}
        onNavigate={handleNavClick}
        onOrderClick={() => {
          setMobileMenuOpen(false);
          navigate('/order');
        }}
        isItemActive={isItemActive}
        isCategoryActive={isCategoryActive}
      />
    </>
  );
}
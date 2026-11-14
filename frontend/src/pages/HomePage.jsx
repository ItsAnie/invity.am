import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import HeroSection from '../components/sections/HeroSection';
import OccasionsSection from '../components/sections/OccasionsSection';
import InvitationCard from '../components/ui/InvitationCard';
import FeaturesSection from '../components/sections/FeaturesSection';
import HowItWorksSection from '../components/sections/HowItWorksSection';
import PricingSection from '../components/sections/PricingSection';
import FaqSection from '../components/sections/FaqSection';
import invitationsData from '../data/invitations';
import useTranslation from '../hooks/useTranslation';
import { fetchInvitations } from '../services/api';

export default function HomePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  // Top 4 curated invitations: initialized with fallback, updated with live Firestore data
  const [featuredInvitations, setFeaturedInvitations] = useState(() => invitationsData.slice(0, 4));

  useEffect(() => {
    let isMounted = true;
    async function loadFeatured() {
      try {
        const data = await fetchInvitations();
        if (isMounted && Array.isArray(data) && data.length > 0) {
          setFeaturedInvitations(data.slice(0, 4));
        }
      } catch (err) {
        // Fallback to static data remains seamlessly active
      }
    }
    loadFeatured();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleOrderInvitation = (invitation) => {
    navigate('/order', { state: { preselectedInvitation: invitation } });
  };

  const handleSelectOccasion = (categoryKey) => {
    navigate(`/invitations?category=${categoryKey}`);
  };

  const handleSelectPackage = (pkg) => {
    navigate('/order', { state: { preselectedPackage: pkg } });
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <HeroSection
        onViewInvitations={() => navigate('/invitations')}
        onOrderClick={() => navigate('/order')}
      />

      {/* 2. Occasions Section */}
      <OccasionsSection onSelectOccasion={handleSelectOccasion} />

      {/* 3. Featured Invitations Showcase (Dramatic Dark Navy #252B38 Background) */}
      <section className="py-20 md:py-28 bg-[#1E232F] text-invity-cream relative border-t border-white/10 overflow-hidden">
        {/* Subtle decorative glow in Dark Navy section */}
        <div
          className="absolute -top-24 right-1/4 w-96 h-96 bg-invity-gold/10 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-invity-gold mb-2 block">
                {t('catalog.badge')}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-invity-cream tracking-tight">
                {t('catalog.title')}
              </h2>
            </div>

            <Link
              to="/invitations"
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-xs font-semibold text-invity-gold hover:text-white uppercase tracking-wider group transition-colors"
            >
              <span>{t('hero.viewInvitations')}</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredInvitations.map((inv) => (
              <InvitationCard
                key={inv.id}
                invitation={inv}
                onOrder={handleOrderInvitation}
                darkTheme={true}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Core Digital Features: Creative Bento Layout */}
      <FeaturesSection />

      {/* 5. How It Works Section */}
      <HowItWorksSection />

      {/* 6. Pricing Packages Section */}
      <PricingSection onSelectPackage={handleSelectPackage} />

      {/* 7. FAQ Accordion Section */}
      <FaqSection />

      {/* 8. Studio Final Banner CTA */}
      <section className="py-20 md:py-28 bg-[#181D26] text-invity-cream border-t border-white/10 relative overflow-hidden text-center">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-invity-gold/5 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-4xl mx-auto px-5 relative z-10">
          <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/10 text-invity-gold flex items-center justify-center mx-auto mb-6 shadow-sm">
            <Sparkles className="w-6 h-6 stroke-[1.75]" />
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-invity-cream tracking-tight leading-tight">
            {t('hero.title')}
          </h2>
          
          <p className="mt-4 text-sm sm:text-base text-invity-text-muted-on-dark max-w-xl mx-auto leading-relaxed">
            {t('hero.description')}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/order"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-invity-gold text-invity-navy font-semibold text-xs uppercase tracking-wide hover:bg-invity-gold-hover transition-all shadow-invity-card"
            >
              {t('hero.createInvitation')}
            </Link>
            <Link
              to="/pricing"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-white/20 text-invity-cream text-xs font-medium uppercase tracking-wide hover:border-white/50 hover:bg-white/[0.08] transition-all"
            >
              {t('nav.pricing')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

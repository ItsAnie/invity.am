import React from 'react';
import { ArrowRight, Sparkles, Music, MapPin, CheckCircle2, Clock, Smartphone, Heart } from 'lucide-react';
import Button from '../ui/Button';
import useTranslation from '../../hooks/useTranslation';
import group from '../../assets/group.png';

export default function HeroSection({ onViewInvitations, onOrderClick }) {
  const { t } = useTranslation();

  return (
    <section id="hero" className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 md:pt-48 md:pb-32 overflow-hidden bg-gradient-to-b from-invity-cream via-[#F5EFE8] to-invity-cream">
      {/* Delicate luxury ambient aura */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-invity-gold/10 via-amber-100/20 to-transparent rounded-full blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute top-20 right-10 w-96 h-96 bg-invity-navy/[0.03] rounded-full blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copy, Trust Signals & Actions */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-invity-cream-card border border-invity-border shadow-invity-soft text-xs font-medium text-invity-navy tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-invity-gold animate-pulse-subtle" aria-hidden="true" />
              <span>InvitY Studio • {t('hero.badge')}</span>
            </div>

            {/* Main Headline: Editorial luxury typography */}
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-[3.75rem] font-normal text-invity-navy tracking-tight leading-[1.12]">
              {t('hero.title')}
            </h1>

            {/* Supporting Copy */}
            <p className="text-sm sm:text-base md:text-lg text-invity-text-muted leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              {t('hero.description')}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={onOrderClick}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-invity-navy text-invity-cream hover:bg-invity-navy-dark text-xs sm:text-sm font-medium tracking-wide uppercase shadow-invity-card hover:shadow-invity-hover transition-all duration-300 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/40"
              >
                {t('hero.createInvitation')}
              </button>

              <button
                type="button"
                onClick={onViewInvitations}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full border border-invity-border hover:border-invity-navy bg-invity-cream-card/80 hover:bg-invity-cream-secondary text-invity-navy text-xs sm:text-sm font-medium tracking-wide uppercase transition-all duration-300 cursor-pointer inline-flex items-center justify-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30"
              >
                <span>{t('hero.viewInvitations')}</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform opacity-70" aria-hidden="true" />
              </button>
            </div>

            {/* Trust Metrics Bar */}
            <div className="pt-6 border-t border-invity-border/70 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
              <div>
                <span className="block font-serif text-xl sm:text-2xl font-semibold text-invity-navy">500+</span>
                <span className="text-[11px] sm:text-xs text-invity-text-muted">{t('hero.stats.invitations')}</span>
              </div>
              <div className="border-x border-invity-border/60 px-2 sm:px-4">
                <span className="block font-serif text-xl sm:text-2xl font-semibold text-invity-navy">50k+</span>
                <span className="text-[11px] sm:text-xs text-invity-text-muted">{t('hero.stats.guests')}</span>
              </div>
              <div>
                <span className="block font-serif text-xl sm:text-2xl font-semibold text-invity-navy">100%</span>
                <span className="text-[11px] sm:text-xs text-invity-text-muted">{t('hero.stats.satisfaction')}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Layered Multi-Device Visual Showcase with Floating Badges */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md sm:max-w-lg">
              {/* Floating Badge 1: Music Soundtrack */}
              <div className="absolute -top-4 -left-3 sm:-left-6 z-20 bg-invity-cream-card/90 backdrop-blur-md border border-invity-border rounded-2xl px-3.5 py-2.5 shadow-invity-card flex items-center gap-2.5 animate-float-slow hidden sm:flex">
                <div className="w-8 h-8 rounded-xl bg-invity-navy text-invity-gold flex items-center justify-center shadow-sm">
                  <Music className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-invity-text-muted block">Soundtrack</span>
                  <div className="flex items-center gap-1">
                    <span className="w-1 h-2 bg-invity-gold rounded-full animate-pulse" />
                    <span className="w-1 h-3.5 bg-invity-gold rounded-full animate-pulse delay-75" />
                    <span className="w-1 h-2.5 bg-invity-gold rounded-full animate-pulse delay-150" />
                    <span className="text-xs font-medium text-invity-navy ml-1">Instrumental Melody</span>
                  </div>
                </div>
              </div>

              {/* Floating Badge 2: Live RSVP Confirmation */}
              <div className="absolute -bottom-4 -left-2 sm:-left-4 z-20 bg-invity-cream-card/90 backdrop-blur-md border border-invity-border rounded-2xl px-4 py-2.5 shadow-invity-card flex items-center gap-3 animate-float-delayed hidden sm:flex">
                <div className="w-8 h-8 rounded-xl bg-[#25D366]/15 text-[#25D366] flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-invity-text-muted block">RSVP System</span>
                  <span className="text-xs font-semibold text-invity-navy">Instant Guest Response</span>
                </div>
              </div>

              {/* Floating Badge 3: GPS Map Navigation */}
              <div className="absolute top-1/3 -right-3 sm:-right-6 z-20 bg-invity-cream-card/90 backdrop-blur-md border border-invity-border rounded-2xl px-3.5 py-2 shadow-invity-card flex items-center gap-2.5 animate-float-slow hidden sm:flex">
                <div className="w-7 h-7 rounded-xl bg-invity-navy text-invity-cream flex items-center justify-center">
                  <MapPin className="w-3.5 h-3.5 text-invity-gold" aria-hidden="true" />
                </div>
                <span className="text-xs font-medium text-invity-navy">1-Tap GPS Navigation</span>
              </div>

              {/* Main Invitation Mockup Artwork */}
              <div className="relative rounded-3xl p-3 bg-gradient-to-tr from-invity-border/40 to-white/60 shadow-invity-hover border border-white/80">
                <img
                  src={group}
                  alt="InvitY digital invitations showcase"
                  className="w-full h-auto object-contain rounded-2xl filter drop-shadow-[0_20px_35px_rgba(37,43,56,0.12)] transition-transform duration-500 hover:scale-[1.01]"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

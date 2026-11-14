import React, { useState } from 'react';
import { 
  CheckCircle2, 
  MapPin, 
  Music, 
  Camera, 
  CalendarDays, 
  Sparkles, 
  Share2, 
  Smartphone,
  Navigation,
  Clock,
  Volume2
} from 'lucide-react';
import useTranslation from '../../hooks/useTranslation';

export default function FeaturesSection() {
  const { t } = useTranslation();
  const [rsvpAnswer, setRsvpAnswer] = useState('yes');

  return (
    <section id="features" className="py-20 md:py-28 bg-invity-cream relative border-t border-invity-border/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-invity-text-muted mb-2.5 block">
            {t('features.badge')}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-invity-navy tracking-tight">
            {t('features.title')}
          </h2>

          <p className="mt-3.5 text-sm sm:text-base text-invity-text-muted leading-relaxed">
            {t('features.subtitle')}
          </p>
        </div>

        {/* Creative Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Bento Item 1: Flagship RSVP & Guest Analytics (Span 7 cols) */}
          <div className="md:col-span-7 bg-invity-cream-card rounded-3xl p-7 sm:p-8 border border-invity-border shadow-invity-soft hover:shadow-invity-card transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-invity-navy text-invity-gold flex items-center justify-center shadow-sm">
                  <CheckCircle2 className="w-6 h-6 stroke-[1.75]" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-invity-gold bg-invity-navy px-3 py-1 rounded-full shadow-sm">
                  Live Interaction
                </span>
              </div>

              <h3 className="font-serif text-2xl font-medium text-invity-navy mb-2">
                {t('features.items.rsvp.title')}
              </h3>
              <p className="text-sm text-invity-text-muted leading-relaxed max-w-lg mb-6">
                {t('features.items.rsvp.desc')}
              </p>
            </div>

            {/* Interactive RSVP Preview Widget */}
            <div className="bg-invity-cream-secondary/60 rounded-2xl p-5 border border-invity-border/80">
              <div className="flex items-center justify-between mb-3 text-xs font-semibold text-invity-navy">
                <span>Guest RSVP Simulation:</span>
                <span className="text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full text-[10px] font-mono">
                  98% Confirmed
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRsvpAnswer('yes')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-medium transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer ${
                    rsvpAnswer === 'yes'
                      ? 'bg-invity-navy text-invity-cream shadow-sm'
                      : 'bg-white border border-invity-border text-invity-navy hover:bg-invity-cream'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Will Attend</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRsvpAnswer('no')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-medium transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer ${
                    rsvpAnswer === 'no'
                      ? 'bg-invity-navy text-invity-cream shadow-sm'
                      : 'bg-white border border-invity-border text-invity-navy hover:bg-invity-cream'
                  }`}
                >
                  <span>Cannot Attend</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bento Item 2: Ambient Soundtrack & Music (Span 5 cols) */}
          <div className="md:col-span-5 bg-gradient-to-br from-[#242A36] to-[#1A1F29] text-invity-cream rounded-3xl p-7 sm:p-8 border border-white/10 shadow-invity-card flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/[0.08] text-invity-gold flex items-center justify-center shadow-sm mb-6 border border-white/15">
                <Music className="w-6 h-6 stroke-[1.75]" aria-hidden="true" />
              </div>

              <h3 className="font-serif text-2xl font-medium text-invity-cream mb-2">
                {t('features.items.music.title')}
              </h3>
              <p className="text-sm text-invity-text-muted-on-dark leading-relaxed mb-6">
                {t('features.items.music.desc')}
              </p>
            </div>

            {/* Audio Waveform Graphic */}
            <div className="bg-white/[0.05] rounded-2xl p-4 border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-invity-gold/20 flex items-center justify-center text-invity-gold">
                  <Volume2 className="w-4 h-4 animate-pulse" />
                </div>
                <div>
                  <span className="text-xs font-medium text-invity-cream block">Atmospheric Music</span>
                  <span className="text-[10px] text-invity-text-muted-on-dark">Auto-play on tap</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {[12, 20, 16, 26, 14, 22, 10, 18, 24, 15].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}px` }}
                    className="w-1 bg-invity-gold/70 rounded-full animate-pulse"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Bento Item 3: GPS Navigation (Span 4 cols) */}
          <div className="md:col-span-4 bg-invity-cream-card rounded-3xl p-7 border border-invity-border shadow-invity-soft hover:shadow-invity-card transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-2xl bg-invity-cream-secondary text-invity-navy flex items-center justify-center mb-5">
                <MapPin className="w-5 h-5 stroke-[1.75]" />
              </div>
              <h3 className="font-serif text-xl font-medium text-invity-navy mb-2">
                {t('features.items.map.title')}
              </h3>
              <p className="text-xs text-invity-text-muted leading-relaxed">
                {t('features.items.map.desc')}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-invity-border/60 flex items-center justify-between text-xs font-medium text-invity-navy">
              <span className="flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-invity-gold" />
                <span>Yandex & Google Maps</span>
              </span>
              <span className="text-[11px] text-invity-text-muted">1-Tap Navigation</span>
            </div>
          </div>

          {/* Bento Item 4: Live Countdown Timer & Schedule (Span 4 cols) */}
          <div className="md:col-span-4 bg-invity-cream-card rounded-3xl p-7 border border-invity-border shadow-invity-soft hover:shadow-invity-card transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-2xl bg-invity-cream-secondary text-invity-navy flex items-center justify-center mb-5">
                <Clock className="w-5 h-5 stroke-[1.75]" />
              </div>
              <h3 className="font-serif text-xl font-medium text-invity-navy mb-2">
                {t('features.items.countdown.title')}
              </h3>
              <p className="text-xs text-invity-text-muted leading-relaxed">
                {t('features.items.countdown.desc')}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-invity-border/60 flex items-center justify-between text-xs font-mono text-invity-navy">
              <span className="bg-invity-cream-secondary px-2.5 py-1 rounded-lg">14d</span>
              <span>:</span>
              <span className="bg-invity-cream-secondary px-2.5 py-1 rounded-lg">08h</span>
              <span>:</span>
              <span className="bg-invity-cream-secondary px-2.5 py-1 rounded-lg">42m</span>
              <span>:</span>
              <span className="bg-invity-cream-secondary px-2.5 py-1 rounded-lg">19s</span>
            </div>
          </div>

          {/* Bento Item 5: 100% Mobile Optimized & Shareable Link (Span 4 cols) */}
          <div className="md:col-span-4 bg-invity-cream-card rounded-3xl p-7 border border-invity-border shadow-invity-soft hover:shadow-invity-card transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-2xl bg-invity-cream-secondary text-invity-navy flex items-center justify-center mb-5">
                <Smartphone className="w-5 h-5 stroke-[1.75]" />
              </div>
              <h3 className="font-serif text-xl font-medium text-invity-navy mb-2">
                {t('features.items.singleLink.title')}
              </h3>
              <p className="text-xs text-invity-text-muted leading-relaxed">
                {t('features.items.singleLink.desc')}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-invity-border/60 flex items-center justify-between text-xs font-medium text-invity-navy">
              <span className="flex items-center gap-1.5">
                <Share2 className="w-3.5 h-3.5 text-invity-gold" />
                <span>WhatsApp • Telegram • SMS</span>
              </span>
              <span className="text-[10px] bg-invity-navy text-invity-cream px-2 py-0.5 rounded-full">Unlimited</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

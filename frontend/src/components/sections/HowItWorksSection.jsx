import React from 'react';
import { Sparkles, Palette, FileText, Wand2, Eye, Send } from 'lucide-react';
import useTranslation from '../../hooks/useTranslation';

export default function HowItWorksSection() {
  const { t } = useTranslation();

  const steps = [
    {
      num: '01',
      title: t('howItWorks.steps.step1.title'),
      desc: t('howItWorks.steps.step1.desc'),
      icon: Palette
    },
    {
      num: '02',
      title: t('howItWorks.steps.step2.title'),
      desc: t('howItWorks.steps.step2.desc'),
      icon: FileText
    },
    {
      num: '03',
      title: t('howItWorks.steps.step3.title'),
      desc: t('howItWorks.steps.step3.desc'),
      icon: Wand2
    },
    {
      num: '04',
      title: t('howItWorks.steps.step4.title'),
      desc: t('howItWorks.steps.step4.desc'),
      icon: Eye
    },
    {
      num: '05',
      title: t('howItWorks.steps.step5.title'),
      desc: t('howItWorks.steps.step5.desc'),
      icon: Send
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-invity-cream-secondary/40 relative overflow-hidden border-t border-invity-border/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-invity-text-muted mb-2.5 block">
            {t('howItWorks.badge')}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-invity-navy tracking-tight">
            {t('howItWorks.title')}
          </h2>

          <p className="mt-3.5 text-sm sm:text-base text-invity-text-muted leading-relaxed">
            {t('howItWorks.subtitle')}
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="group relative bg-invity-cream-card rounded-2xl p-6 border border-invity-border hover:border-invity-navy/60 shadow-invity-soft hover:shadow-invity-card transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1"
              >
                <div>
                  {/* Step Top Bar: Number + Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-serif text-3xl font-semibold text-invity-gold group-hover:text-invity-navy transition-colors select-none">
                      {step.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-invity-cream-secondary flex items-center justify-center text-invity-navy group-hover:bg-invity-navy group-hover:text-invity-cream transition-all duration-200 shadow-sm">
                      <Icon className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-base sm:text-lg font-medium text-invity-navy mb-2 group-hover:text-black transition-colors">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-invity-text-muted leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Subtle Step Tag */}
                <div className="mt-6 pt-3 border-t border-invity-border/60 text-[10px] uppercase tracking-wider font-semibold text-invity-text-muted">
                  Step {idx + 1} of 5
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

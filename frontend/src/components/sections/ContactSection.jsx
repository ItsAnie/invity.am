import React, { useState } from 'react';
import { Sparkles, Phone, Mail, Instagram, Clock, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import contactConfig from '../../data/contactConfig';
import useTranslation from '../../hooks/useTranslation';
import { submitContact } from '../../services/api';

export default function ContactSection() {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || (!formData.phone.trim() && !formData.email.trim()) || !formData.message.trim()) {
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      await submitContact(formData);
      setStatus('success');
      setFormData({ name: '', phone: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      console.error('Contact error:', err);
      setStatus('error');
      setErrorMessage(err.message || 'Error sending message');
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-invity-cream relative border-t border-invity-border/60">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-invity-text-muted mb-2.5 block">
            {t('contact.badge')}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-invity-navy tracking-tight">
            {t('contact.title')}
          </h2>

          <p className="mt-3.5 text-sm sm:text-base text-invity-text-muted leading-relaxed">
            {t('contact.subtitle')}
          </p>
        </div>

        {/* 2-Column Layout: Direct Details + Quick Message Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-start">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-4">
            {/* Phone */}
            <a
              href={`tel:${contactConfig.phoneRaw}`}
              className="flex items-center gap-4 p-5 bg-invity-cream-card rounded-2xl border border-invity-border shadow-invity-soft hover:border-invity-navy/60 transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30"
            >
              <div className="w-11 h-11 rounded-xl bg-invity-cream-secondary flex items-center justify-center text-invity-navy group-hover:bg-invity-navy group-hover:text-invity-cream transition-all duration-200 shadow-sm flex-shrink-0">
                <Phone className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-invity-text-muted block font-medium">
                  {t('contact.info.phoneTitle')}
                </span>
                <span className="text-sm sm:text-base font-semibold text-invity-navy group-hover:text-black transition-colors">
                  {contactConfig.phoneDisplay}
                </span>
              </div>
            </a>
            
            {/* Instagram */}
            <a
              href={contactConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-invity-cream-card rounded-2xl border border-invity-border shadow-invity-soft hover:border-invity-navy/60 transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30"
            >
              <div className="w-11 h-11 rounded-xl bg-invity-cream-secondary flex items-center justify-center text-invity-navy group-hover:bg-invity-navy group-hover:text-invity-cream transition-all duration-200 shadow-sm flex-shrink-0">
                <Instagram className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-invity-text-muted block font-medium">
                  {t('contact.info.instagramTitle')}
                </span>
                <span className="text-sm sm:text-base font-semibold text-invity-navy group-hover:text-black transition-colors">
                  {contactConfig.instagramHandle}
                </span>
              </div>
            </a>
          </div>

          {/* Right Column: Message Form */}
          <div className="lg:col-span-7 bg-invity-cream-card rounded-3xl p-6 sm:p-8 border border-invity-border shadow-invity-card">
            <h3 className="font-serif text-xl sm:text-2xl font-medium text-invity-navy mb-6">
              {t('contact.form.title')}
            </h3>

            {status === 'success' && (
              <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-3 text-emerald-900 text-xs sm:text-sm shadow-sm animate-fade-in">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" aria-hidden="true" />
                <span>{t('contact.form.success')}</span>
              </div>
            )}

            {status === 'error' && (
              <div className="mb-6 p-4 bg-red-50/90 border border-red-200 rounded-xl flex items-center gap-3 text-red-800 text-xs sm:text-sm animate-fade-in">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-invity-navy mb-1.5">
                  {t('contact.form.name')} <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-invity-cream-secondary/50 border border-invity-border focus:border-invity-navy text-xs sm:text-sm text-invity-navy outline-none transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-invity-navy/20"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-medium text-invity-navy mb-1.5">
                    {t('order.fields.phone')} <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-invity-cream-secondary/50 border border-invity-border focus:border-invity-navy text-xs sm:text-sm text-invity-navy outline-none transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-invity-navy/20"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-invity-navy mb-1.5">
                    {t('order.fields.email')}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-invity-cream-secondary/50 border border-invity-border focus:border-invity-navy text-xs sm:text-sm text-invity-navy outline-none transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-invity-navy/20"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-invity-navy mb-1.5">
                  {t('contact.form.message')} <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-invity-cream-secondary/50 border border-invity-border focus:border-invity-navy text-xs sm:text-sm text-invity-navy outline-none transition-all shadow-sm resize-y focus-visible:ring-2 focus-visible:ring-invity-navy/20"
                ></textarea>
              </div>

              <div className="pt-2 text-right">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-invity-navy hover:bg-invity-navy-dark text-invity-cream text-xs font-medium tracking-wide uppercase shadow-invity-soft hover:shadow-invity-card transition-all cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/40"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                      <span>{t('contact.form.submitting')}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t('contact.form.submit')}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

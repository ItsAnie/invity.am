import React, { useEffect } from 'react';
import { X, CheckCircle2, Instagram, MessageCircle, Sparkles } from 'lucide-react';
import contactConfig from '../../data/contactConfig';
import useTranslation from '../../hooks/useTranslation';

/**
 * Branded InvitY Order Confirmation Modal
 * Displays after successful order placement with direct Instagram & WhatsApp handoff options.
 */
export default function OrderSuccessModal({ isOpen, onClose, orderDetails }) {
  const { t, currentLanguage } = useTranslation();

  // Handle Escape key to dismiss
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const orderId = orderDetails?.id || orderDetails?._id || '';
  const orderRef = orderId ? `#${orderId.slice(-6).toUpperCase()}` : '';

  // Prefilled WhatsApp message
  const getWhatsAppMessage = () => {
    if (currentLanguage === 'hy') {
      return orderRef
        ? `Բարև ձեզ, ես պատվիրել եմ հրավիրատոմս InvitY-ում (${orderRef})։ Ցանկանում եմ քննարկել մանրամասները։`
        : `Բարև ձեզ, ես պատվիրել եմ հրավիրատոմս InvitY-ում։ Ցանկանում եմ քննարկել մանրամասները։`;
    }
    if (currentLanguage === 'ru') {
      return orderRef
        ? `Здравствуйте, я оформил(а) заказ на пригласительное в InvitY (${orderRef}). Хочу обсудить детали.`
        : `Здравствуйте, я оформил(а) заказ на пригласительное в InvitY. Хочу обсудить детали.`;
    }
    return orderRef
      ? `Hello, I placed an invitation order with InvitY (${orderRef}). I would like to discuss the details.`
      : `Hello, I placed an invitation order with InvitY. I would like to discuss the details.`;
  };

  const whatsappUrl = `https://wa.me/${contactConfig.phoneRaw}?text=${encodeURIComponent(getWhatsAppMessage())}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-success-title"
    >
      {/* Backdrop with luxury blur in InvitY Dark Navy */}
      <div
        className="fixed inset-0 bg-invity-navy/70 backdrop-blur-md transition-opacity animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Content */}
      <div className="relative w-full max-w-lg bg-invity-cream-card border border-invity-border/80 rounded-3xl p-6 sm:p-8 shadow-invity-dark z-10 animate-slide-down transform transition-all text-center">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={t('order.modal.closeButton')}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full text-invity-text-muted hover:text-invity-navy hover:bg-invity-cream-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30 cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Studio Brand Crest */}
        <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-gradient-to-tr from-invity-navy to-invity-navy-light flex items-center justify-center text-invity-cream shadow-invity-soft border border-invity-border/60">
          <CheckCircle2 className="w-7 h-7 text-invity-gold stroke-[2]" aria-hidden="true" />
        </div>

        {/* Small Brand Eyebrow */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-invity-cream-secondary text-[11px] font-semibold uppercase tracking-wider text-invity-navy mb-3 border border-invity-border/60">
          <Sparkles className="w-3 h-3 text-invity-gold" aria-hidden="true" />
          <span>InvitY Studio</span>
          {orderRef && <span className="text-invity-navy font-mono ml-1">{orderRef}</span>}
        </div>

        {/* Main Title */}
        <h3
          id="order-success-title"
          className="font-serif text-2xl sm:text-3xl font-medium text-invity-navy tracking-tight leading-snug"
        >
          {t('order.modal.title')}
        </h3>

        {/* Subtitle */}
        <p className="mt-2 text-sm text-invity-text-muted leading-relaxed">
          {t('order.modal.subtitle')}
        </p>

        {/* Prompt */}
        <p className="mt-4 text-xs sm:text-sm text-invity-navy font-medium leading-relaxed max-w-md mx-auto">
          {t('order.modal.prompt')}
        </p>

        {/* Action Buttons: Instagram & WhatsApp */}
        <div className="mt-6 space-y-3">
          {/* Instagram Option */}
          <a
            href={contactConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-3 py-3.5 px-5 rounded-full bg-gradient-to-r from-invity-navy to-invity-navy-dark text-invity-cream hover:bg-black text-xs sm:text-sm font-medium tracking-wide shadow-invity-card transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/40 group"
          >
            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-pink-200 group-hover:scale-110 transition-transform">
              <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
            <span>{t('order.modal.instagramButton')}</span>
          </a>

          {/* WhatsApp Option */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-3 py-3.5 px-5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs sm:text-sm font-medium tracking-wide shadow-invity-card transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600/40 group"
          >
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
            <span>{t('order.modal.whatsappButton')}</span>
          </a>

          {/* Dismiss Option */}
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 text-xs font-medium text-invity-text-muted hover:text-invity-navy hover:bg-invity-cream-secondary rounded-full transition-colors cursor-pointer focus-visible:outline-none"
          >
            {t('order.modal.closeButton')}
          </button>
        </div>
      </div>
    </div>
  );
}

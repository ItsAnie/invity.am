import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Copy,
  Check,
  ExternalLink
} from 'lucide-react';
import useTranslation from '../../hooks/useTranslation';
import {
  formatOrderMessageArmenian,
  buildWhatsAppUrl,
  buildTelegramUrl,
  copyOrderMessageToClipboard
} from '../../utils/orderMessaging';

function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm5.82 14.01c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-.99-.32-1.71-.63-3.01-1.3-4.97-4.33-5.12-4.53-.15-.2-1.22-1.63-1.22-3.11 0-1.48.77-2.21 1.05-2.51.28-.3.61-.37.81-.37.2 0 .41.01.58.01.19 0 .44-.07.69.53.26.62.87 2.14.95 2.3.08.15.13.34.03.54-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.07.12.07.72-.17 1.4Z" />
    </svg>
  );
}

function TelegramIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0Zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635Z" />
    </svg>
  );
}

/**
 * Branded InvitY Messaging Selection Modal
 * Appears after order form validation & submission, allowing the customer
 * to choose between WhatsApp and Telegram with a preformatted Armenian message.
 */
export default function OrderSuccessModal({ isOpen, onClose, orderDetails }) {
  const { t } = useTranslation();

  const [selectedPlatform, setSelectedPlatform] = useState('whatsapp');
  const [redirectedPlatform, setRedirectedPlatform] = useState(null);
  const [copied, setCopied] = useState(false);

  // Smooth open/close animation state
  const [isRendered, setIsRendered] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      setIsClosing(false);
      setSelectedPlatform('whatsapp');
      setRedirectedPlatform(null);
      setCopied(false);
    } else if (isRendered) {
      setIsClosing(true);
      const timer = setTimeout(() => {
        setIsRendered(false);
        setIsClosing(false);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isOpen, isRendered]);

  // Lock body scroll and close on Escape key
  useEffect(() => {
    if (!isRendered) return;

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
  }, [isRendered, onClose]);

  const safeOrderDetails =
    orderDetails && typeof orderDetails === 'object' ? orderDetails : null;

  const orderId = safeOrderDetails?.id || safeOrderDetails?._id || '';
  const orderRef = orderId ? `#${String(orderId).slice(-6).toUpperCase()}` : '';

  const orderMessage = useMemo(
    () => (safeOrderDetails ? formatOrderMessageArmenian(safeOrderDetails) : ''),
    [safeOrderDetails]
  );

  const whatsappUrl = useMemo(
    () => (orderMessage ? buildWhatsAppUrl(orderMessage) : '#'),
    [orderMessage]
  );
  const telegramUrl = useMemo(
    () => (orderMessage ? buildTelegramUrl(orderMessage) : '#'),
    [orderMessage]
  );

  if (!isRendered || !safeOrderDetails) return null;

  const handleCopyMessage = async () => {
    const ok = await copyOrderMessageToClipboard(orderMessage);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleContinue = (e) => {
    e.preventDefault();

    if (selectedPlatform === 'telegram') {
      // Copy first so clipboard fallback works seamlessly if Telegram client ignores ?text=
      copyOrderMessageToClipboard(orderMessage).then((ok) => {
        if (ok) setCopied(true);
      });
      window.open(telegramUrl, '_blank', 'noopener,noreferrer');
      setRedirectedPlatform('telegram');
      return;
    }

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setRedirectedPlatform('whatsapp');
  };

  const activeChatUrl = redirectedPlatform === 'telegram' ? telegramUrl : whatsappUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-success-title"
    >
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-invity-navy/70 backdrop-blur-md transition-opacity duration-200 ${
          isClosing ? 'opacity-0' : 'opacity-100 animate-fade-in'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div
        className={`relative w-full max-w-md bg-invity-cream border border-invity-border rounded-3xl p-6 sm:p-8 shadow-invity-dark z-10 text-center transition-all duration-200 ${
          isClosing
            ? 'opacity-0 scale-95 translate-y-2'
            : 'opacity-100 scale-100 translate-y-0 animate-slide-down'
        }`}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={t('order.modal.closeButton')}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full text-invity-text-muted hover:text-invity-navy hover:bg-invity-cream-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30 cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Studio Crest */}
        <div className="mx-auto mb-3.5 w-12 h-12 rounded-2xl bg-invity-navy flex items-center justify-center text-invity-cream shadow-invity-soft border border-invity-border/40">
          <CheckCircle2 className="w-6 h-6 text-invity-gold stroke-[2]" aria-hidden="true" />
        </div>

        {/* Studio Pill */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-invity-cream-card text-[11px] font-semibold uppercase tracking-wider text-invity-navy mb-3 border border-invity-border">
          <Sparkles className="w-3 h-3 text-invity-gold" aria-hidden="true" />
          <span>InvitY Studio</span>
          {orderRef && <span className="text-invity-navy font-mono ml-1">{orderRef}</span>}
        </div>

        {/* Title & Subtitle */}
        <h3
          id="order-success-title"
          className="font-serif text-xl sm:text-2xl font-medium text-invity-navy tracking-tight leading-snug"
        >
          {redirectedPlatform === 'telegram'
            ? t('order.modal.telegramFallbackTitle')
            : t('order.modal.title')}
        </h3>

        <p className="mt-1.5 text-xs sm:text-sm text-invity-text-muted leading-relaxed">
          {t('order.modal.subtitle')}
        </p>

        {/* Step 1: Select Messaging Platform via Radio Inputs */}
        {!redirectedPlatform ? (
          <form onSubmit={handleContinue} className="mt-5 text-left">
            <p className="text-xs sm:text-[13px] text-invity-navy font-medium text-center mb-4 leading-relaxed">
              {t('order.modal.prompt')}
            </p>

            <div
              role="radiogroup"
              aria-labelledby="order-success-title"
              className="space-y-3"
            >
              {/* WhatsApp Radio Option */}
              <label
                htmlFor="platform-whatsapp"
                className={`flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 cursor-pointer select-none ${
                  selectedPlatform === 'whatsapp'
                    ? 'bg-invity-navy text-invity-cream border-invity-navy shadow-invity-card'
                    : 'bg-invity-cream-card text-invity-navy border-invity-border hover:border-invity-navy/50'
                }`}
              >
                <input
                  id="platform-whatsapp"
                  type="radio"
                  name="messaging-platform"
                  value="whatsapp"
                  checked={selectedPlatform === 'whatsapp'}
                  onChange={() => setSelectedPlatform('whatsapp')}
                  className="sr-only peer"
                />

                {/* Custom Radio Indicator */}
                <span
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                    selectedPlatform === 'whatsapp'
                      ? 'border-invity-gold bg-invity-gold/10'
                      : 'border-invity-border bg-invity-cream'
                  }`}
                  aria-hidden="true"
                >
                  {selectedPlatform === 'whatsapp' && (
                    <span className="w-2.5 h-2.5 rounded-full bg-invity-gold" />
                  )}
                </span>

                {/* WhatsApp Brand Badge */}
                <span
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                    selectedPlatform === 'whatsapp'
                      ? 'bg-[#25D366] text-white'
                      : 'bg-[#25D366]/10 text-[#1DA851]'
                  }`}
                >
                  <WhatsAppIcon className="w-5 h-5" />
                </span>

                {/* Label & Description */}
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold leading-tight">
                    {t('order.modal.whatsappLabel')}
                  </div>
                  <div
                    className={`text-[11.5px] mt-0.5 leading-snug ${
                      selectedPlatform === 'whatsapp'
                        ? 'text-invity-cream/75'
                        : 'text-invity-text-muted'
                    }`}
                  >
                    {t('order.modal.whatsappDesc')}
                  </div>
                </div>
              </label>

              {/* Telegram Radio Option */}
              <label
                htmlFor="platform-telegram"
                className={`flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 cursor-pointer select-none ${
                  selectedPlatform === 'telegram'
                    ? 'bg-invity-navy text-invity-cream border-invity-navy shadow-invity-card'
                    : 'bg-invity-cream-card text-invity-navy border-invity-border hover:border-invity-navy/50'
                }`}
              >
                <input
                  id="platform-telegram"
                  type="radio"
                  name="messaging-platform"
                  value="telegram"
                  checked={selectedPlatform === 'telegram'}
                  onChange={() => setSelectedPlatform('telegram')}
                  className="sr-only peer"
                />

                {/* Custom Radio Indicator */}
                <span
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                    selectedPlatform === 'telegram'
                      ? 'border-invity-gold bg-invity-gold/10'
                      : 'border-invity-border bg-invity-cream'
                  }`}
                  aria-hidden="true"
                >
                  {selectedPlatform === 'telegram' && (
                    <span className="w-2.5 h-2.5 rounded-full bg-invity-gold" />
                  )}
                </span>

                {/* Telegram Brand Badge */}
                <span
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                    selectedPlatform === 'telegram'
                      ? 'bg-[#229ED9] text-white'
                      : 'bg-[#229ED9]/10 text-[#1D8EC4]'
                  }`}
                >
                  <TelegramIcon className="w-5 h-5" />
                </span>

                {/* Label & Description */}
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold leading-tight">
                    {t('order.modal.telegramLabel')}
                  </div>
                  <div
                    className={`text-[11.5px] mt-0.5 leading-snug ${
                      selectedPlatform === 'telegram'
                        ? 'text-invity-cream/75'
                        : 'text-invity-text-muted'
                    }`}
                  >
                    {t('order.modal.telegramDesc')}
                  </div>
                </div>
              </label>
            </div>

            <p className="mt-3.5 text-[11.5px] text-invity-text-muted text-center">
              {t('order.modal.sendNote')}
            </p>

            {/* Primary "Շարունակել" CTA & Close */}
            <div className="mt-5 space-y-2.5">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-invity-navy hover:bg-invity-navy-dark text-invity-cream text-xs sm:text-sm font-semibold tracking-wide shadow-invity-card transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/40 group"
              >
                <span>{t('order.modal.continueButton')}</span>
                <ArrowRight
                  className="w-4 h-4 text-invity-gold transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2 px-4 text-xs font-medium text-invity-text-muted hover:text-invity-navy hover:bg-invity-cream-secondary rounded-full transition-colors cursor-pointer focus-visible:outline-none"
              >
                {t('order.modal.closeButton')}
              </button>
            </div>
          </form>
        ) : (
          /* Step 2: Post-redirect confirmation & Telegram clipboard fallback instruction */
          <div className="mt-5 space-y-4">
            <div className="p-4 rounded-2xl bg-invity-cream-card border border-invity-border text-xs sm:text-[13px] text-invity-navy leading-relaxed text-left">
              {redirectedPlatform === 'telegram'
                ? t('order.modal.telegramFallbackDesc')
                : t('order.modal.whatsappFallbackDesc')}
            </div>

            <div className="space-y-2.5">
              <a
                href={activeChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-invity-navy hover:bg-invity-navy-dark text-invity-cream text-xs sm:text-sm font-semibold tracking-wide shadow-invity-card transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/40"
              >
                {redirectedPlatform === 'telegram' ? (
                  <TelegramIcon className="w-4 h-4 text-[#229ED9]" />
                ) : (
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                )}
                <span>{t('order.modal.openChatButton')}</span>
                <ExternalLink className="w-3.5 h-3.5 text-invity-gold" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-invity-cream-card hover:bg-invity-cream-secondary border border-invity-border text-invity-navy text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    <span>{t('order.modal.copiedBadge')}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-invity-navy" aria-hidden="true" />
                    <span>{t('order.modal.copyButton')}</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => setRedirectedPlatform(null)}
                  className="py-2 px-3 text-xs font-medium text-invity-text-muted hover:text-invity-navy transition-colors cursor-pointer"
                >
                  {t('order.modal.changePlatform')}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="py-2 px-3 text-xs font-medium text-invity-text-muted hover:text-invity-navy transition-colors cursor-pointer"
                >
                  {t('order.modal.closeButton')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

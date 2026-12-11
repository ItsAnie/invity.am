import React, { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import useTranslation from '../../hooks/useTranslation';
import { submitOrder } from '../../services/api';
import OrderSuccessModal from '../ui/OrderSuccessModal';

export default function OrderSection({ preselectedInvitation, preselectedPackage }) {
  const { t, getLocalized } = useTranslation();

  const [formData, setFormData] = useState({
    name: '',
    brideName: '',
    groomName: '',
    phone: '',
    email: '',
    eventType: 'wedding',
    preferredInvitation: '',
    package: 'elegant',
    eventDate: '',
    message: ''
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittedOrderDetails, setSubmittedOrderDetails] = useState(null);

  const isWeddingOrEngagement = formData.eventType === 'wedding' || formData.eventType === 'engagement';

  // Sync pre-selected invitation or package if passed down
  useEffect(() => {
    if (preselectedInvitation) {
      const invTitle = typeof preselectedInvitation.title === 'object'
        ? getLocalized(preselectedInvitation.title)
        : preselectedInvitation.title;

      setFormData(prev => ({
        ...prev,
        preferredInvitation: invTitle,
        eventType: preselectedInvitation.category || prev.eventType
      }));
    }
  }, [preselectedInvitation, getLocalized]);

  useEffect(() => {
    if (preselectedPackage) {
      setFormData(prev => ({
        ...prev,
        package: preselectedPackage.key || prev.package
      }));
    }
  }, [preselectedPackage]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const errors = {};
    if (isWeddingOrEngagement) {
      if (!formData.brideName.trim()) {
        errors.brideName = t('order.messages.validationError');
      }
      if (!formData.groomName.trim()) {
        errors.groomName = t('order.messages.validationError');
      }
    } else {
      if (!formData.name.trim()) {
        errors.name = t('order.messages.validationError');
      }
    }

    if (!formData.phone.trim() || formData.phone.trim().length < 5) {
      errors.phone = t('order.messages.validationError');
    }
    if (!formData.eventType) {
      errors.eventType = t('order.messages.validationError');
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Invalid email';
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    // Prepare payload
    const submissionPayload = {
      ...formData,
      name: isWeddingOrEngagement
        ? `${formData.brideName.trim()} & ${formData.groomName.trim()}`
        : formData.name.trim(),
      brideName: isWeddingOrEngagement ? formData.brideName.trim() : null,
      groomName: isWeddingOrEngagement ? formData.groomName.trim() : null,
    };

    const formSnapshot = {
      ...formData,
      name: formData.name.trim(),
      brideName: isWeddingOrEngagement ? formData.brideName.trim() : '',
      groomName: isWeddingOrEngagement ? formData.groomName.trim() : '',
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      preferredInvitation: formData.preferredInvitation.trim(),
      eventDate: formData.eventDate,
      message: formData.message.trim(),
    };

    try {
      const res = await submitOrder(submissionPayload);
      const serverData = res?.data || res || {};
      setStatus('success');
      setSubmittedOrderDetails({
        ...formSnapshot,
        id: serverData.id || serverData._id || '',
      });
      setIsModalOpen(true);

      // Gentle celebratory confetti in InvitY colors
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#252B38', '#C2A87E', '#F9F5F2', '#1A1F29']
      });

      // Reset form
      setTimeout(() => {
        setFormData({
          name: '',
          brideName: '',
          groomName: '',
          phone: '',
          email: '',
          eventType: 'wedding',
          preferredInvitation: '',
          package: 'elegant',
          eventDate: '',
          message: ''
        });
      }, 1200);
    } catch (err) {
      console.error('Order submission error:', err);
      setStatus('error');
      setErrorMessage(err.message || t('order.messages.errorDesc'));
    }
  };

  return (
    <section id="order" className="py-20 md:py-28 bg-elaris-bg relative border-t border-elaris-border/40">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-elaris-text-muted mb-2 block">
            {t('order.badge')}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-elaris-dark tracking-tight">
            {t('order.title')}
          </h2>

          <p className="mt-3.5 text-sm sm:text-base text-elaris-text-muted leading-relaxed">
            {t('order.subtitle')}
          </p>
        </div>

        {/* Success Alert Banner */}
        {status === 'success' && (
          <div className="mb-8 p-6 bg-elaris-bg-card border border-elaris-border rounded-2xl text-center space-y-2 animate-fade-in shadow-elaris-soft">
            <CheckCircle2 className="w-10 h-10 text-elaris-accent mx-auto" aria-hidden="true" />
            <h3 className="font-serif text-lg font-medium text-elaris-dark">
              {t('order.messages.successTitle')}
            </h3>
            <p className="text-xs sm:text-sm text-elaris-text-muted max-w-md mx-auto">
              {t('order.messages.successDesc')}
            </p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="mt-3 inline-flex text-xs font-medium text-elaris-dark hover:text-black underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-elaris-dark/30 rounded"
            >
              {t('order.fields.submit')}
            </button>
          </div>
        )}

        {/* Error Alert Banner */}
        {status === 'error' && (
          <div className="mb-8 p-4 bg-red-50/90 border border-red-200 rounded-xl flex items-start gap-3 animate-fade-in">
            <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h4 className="text-xs font-semibold text-red-900">{t('order.messages.errorTitle')}</h4>
              <p className="text-xs text-red-700 mt-0.5">{errorMessage || t('order.messages.errorDesc')}</p>
            </div>
          </div>
        )}

        {/* Form Container */}
        <form
          onSubmit={handleSubmit}
          className="bg-elaris-bg-card rounded-2xl p-6 sm:p-9 border border-elaris-border shadow-elaris-soft"
          noValidate
        >
          <div className="space-y-5">
            {/* Event Type Dropdown - Determines Name Fields */}
            <div>
              <label htmlFor="order-event-type" className="block text-xs font-medium text-elaris-dark mb-1.5">
                {t('order.fields.eventType')} <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <select
                id="order-event-type"
                name="eventType"
                value={formData.eventType}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 rounded-xl bg-elaris-bg border border-elaris-border focus:border-elaris-dark text-xs sm:text-sm text-elaris-text outline-none transition-all shadow-sm cursor-pointer focus-visible:ring-2 focus-visible:ring-elaris-dark/20"
              >
                <option value="wedding">{t('order.eventOptions.wedding')}</option>
                <option value="engagement">{t('order.eventOptions.engagement')}</option>
                <option value="birthday">{t('order.eventOptions.birthday')}</option>
                <option value="baptism">{t('order.eventOptions.baptism')}</option>
                <option value="corporate">{t('order.eventOptions.corporate')}</option>
              </select>
            </div>

            {/* Package Selection */}
            <div>
              <label className="block text-xs font-medium text-elaris-dark mb-1.5">
                {t('pricing.title')}
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { key: 'start', label: 'START', price: '10,000 ֏' },
                  { key: 'elegant', label: 'CLASSIC', price: '13,000 ֏' },
                  { key: 'signature', label: 'SIGNATURE', price: '26,000 ֏' }
                ].map((pkg) => {
                  const isSelected = formData.package === pkg.key;
                  return (
                    <button
                      key={pkg.key}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, package: pkg.key }))}
                      className={`py-2 px-3 rounded-xl border text-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-elaris-dark/30 ${
                        isSelected
                          ? 'bg-elaris-dark text-elaris-bg border-elaris-dark shadow-sm'
                          : 'bg-elaris-bg border-elaris-border text-elaris-text hover:bg-elaris-bg-secondary/50'
                      }`}
                    >
                      <div className="text-xs font-semibold">{pkg.label}</div>
                      <div className={`text-[10.5px] ${isSelected ? 'text-elaris-bg/80' : 'text-elaris-text-muted'}`}>{pkg.price}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Conditional Name Fields: Bride & Groom OR Single Name */}
            {isWeddingOrEngagement ? (
              /* Two separate name fields for Wedding / Engagement */
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 animate-fade-in">
                {/* Bride's Name */}
                <div>
                  <label htmlFor="order-bride-name" className="block text-xs font-medium text-elaris-dark mb-1.5">
                    {t('order.fields.brideName')} <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="order-bride-name"
                    type="text"
                    name="brideName"
                    value={formData.brideName}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-2.5 rounded-xl bg-elaris-bg border text-xs sm:text-sm text-elaris-text outline-none transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-elaris-dark/20 ${
                      fieldErrors.brideName ? 'border-red-400 focus:ring-1 focus:ring-red-400' : 'border-elaris-border focus:border-elaris-dark'
                    }`}
                  />
                  {fieldErrors.brideName && (
                    <span className="text-[11px] text-red-500 mt-1 block">{fieldErrors.brideName}</span>
                  )}
                </div>

                {/* Groom's Name */}
                <div>
                  <label htmlFor="order-groom-name" className="block text-xs font-medium text-elaris-dark mb-1.5">
                    {t('order.fields.groomName')} <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="order-groom-name"
                    type="text"
                    name="groomName"
                    value={formData.groomName}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-2.5 rounded-xl bg-elaris-bg border text-xs sm:text-sm text-elaris-text outline-none transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-elaris-dark/20 ${
                      fieldErrors.groomName ? 'border-red-400 focus:ring-1 focus:ring-red-400' : 'border-elaris-border focus:border-elaris-dark'
                    }`}
                  />
                  {fieldErrors.groomName && (
                    <span className="text-[11px] text-red-500 mt-1 block">{fieldErrors.groomName}</span>
                  )}
                </div>
              </div>
            ) : (
              /* Single Name Field for other event types (Birthday, Baptism, Corporate) */
              <div className="animate-fade-in">
                <label htmlFor="order-full-name" className="block text-xs font-medium text-elaris-dark mb-1.5">
                  {t('order.fields.name')} <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <input
                  id="order-full-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t('order.fields.namePlaceholder')}
                  required
                  className={`w-full px-4 py-2.5 rounded-xl bg-elaris-bg border text-xs sm:text-sm text-elaris-text outline-none transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-elaris-dark/20 ${
                    fieldErrors.name ? 'border-red-400 focus:ring-1 focus:ring-red-400' : 'border-elaris-border focus:border-elaris-dark'
                  }`}
                />
                {fieldErrors.name && (
                  <span className="text-[11px] text-red-500 mt-1 block">{fieldErrors.name}</span>
                )}
              </div>
            )}

            {/* Contact Details: Phone & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="order-phone" className="block text-xs font-medium text-elaris-dark mb-1.5">
                  {t('order.fields.phone')} <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-2.5 rounded-xl bg-elaris-bg border text-xs sm:text-sm text-elaris-text outline-none transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-elaris-dark/20 ${
                    fieldErrors.phone ? 'border-red-400 focus:ring-1 focus:ring-red-400' : 'border-elaris-border focus:border-elaris-dark'
                  }`}
                />
              </div>

              <div>
                <label htmlFor="order-email" className="block text-xs font-medium text-elaris-dark mb-1.5">
                  {t('order.fields.email')}
                </label>
                <input
                  id="order-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-elaris-bg border border-elaris-border focus:border-elaris-dark text-xs sm:text-sm text-elaris-text outline-none transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-elaris-dark/20"
                />
              </div>
            </div>

            {/* Details: Preferred Invitation & Event Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="order-preferred-invitation" className="block text-xs font-medium text-elaris-dark mb-1.5">
                  {t('order.fields.preferredInvitation')}
                </label>
                <input
                  id="order-preferred-invitation"
                  type="text"
                  name="preferredInvitation"
                  value={formData.preferredInvitation}
                  onChange={handleChange}
                  placeholder={t('order.fields.preferredInvitationPlaceholder')}
                  className="w-full px-4 py-2.5 rounded-xl bg-elaris-bg border border-elaris-border focus:border-elaris-dark text-xs sm:text-sm text-elaris-text outline-none transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-elaris-dark/20"
                />
              </div>

              <div>
                <label htmlFor="order-event-date" className="block text-xs font-medium text-elaris-dark mb-1.5">
                  {t('order.fields.eventDate')}
                </label>
                <input
                  id="order-event-date"
                  type="date"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-elaris-bg border border-elaris-border focus:border-elaris-dark text-xs sm:text-sm text-elaris-text outline-none transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-elaris-dark/20"
                />
              </div>
            </div>

            {/* Message / Wishes */}
            <div>
              <label htmlFor="order-message" className="block text-xs font-medium text-elaris-dark mb-1.5">
                {t('order.fields.message')}
              </label>
              <textarea
                id="order-message"
                name="message"
                rows="3"
                value={formData.message}
                onChange={handleChange}
                placeholder={t('order.fields.messagePlaceholder')}
                className="w-full px-4 py-2.5 rounded-xl bg-elaris-bg border border-elaris-border focus:border-elaris-dark text-xs sm:text-sm text-elaris-text outline-none transition-all shadow-sm resize-y focus-visible:ring-2 focus-visible:ring-elaris-dark/20"
              ></textarea>
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-7 text-center sm:text-right">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-elaris-dark hover:bg-black text-elaris-bg text-xs font-medium tracking-wide uppercase shadow-sm transition-all cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-elaris-dark/30"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  <span>{t('order.fields.submitting')}</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t('order.fields.submit')}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Branded InvitY Confirmation Modal */}
      <OrderSuccessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        orderDetails={submittedOrderDetails}
      />
    </section>
  );
}

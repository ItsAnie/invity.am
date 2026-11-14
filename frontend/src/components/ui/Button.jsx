import React from 'react';

/**
 * Reusable InvitY Button Component
 * Editorial Dark Navy (#252B38) & Warm Off-White (#F9F5F2) luxury aesthetic
 */
export default function Button({
  children,
  variant = 'primary', // 'primary', 'secondary', 'outline', 'ghost', 'gold'
  size = 'md', // 'sm', 'md', 'lg'
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  icon: Icon,
  iconPosition = 'left'
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-invity-navy focus-visible:ring-offset-invity-cream disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none';

  const variants = {
    primary: 'bg-invity-navy text-invity-cream hover:bg-invity-navy-dark shadow-invity-soft hover:shadow-invity-card transform hover:-translate-y-0.5 active:translate-y-0',
    secondary: 'bg-invity-cream-secondary text-invity-navy border border-invity-border hover:bg-invity-cream-accent shadow-sm',
    outline: 'border border-invity-border text-invity-navy hover:border-invity-navy hover:bg-invity-cream-secondary/60',
    ghost: 'text-invity-navy hover:bg-invity-cream-secondary/60',
    gold: 'bg-invity-gold text-invity-navy font-semibold hover:bg-invity-gold-hover shadow-invity-card'
  };

  const sizes = {
    sm: 'text-xs px-3.5 py-1.5 gap-1.5',
    md: 'text-xs sm:text-sm px-5 py-2.5 gap-2',
    lg: 'text-sm sm:text-base px-7 py-3 gap-2.5'
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-3.5 h-3.5 flex-shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-3.5 h-3.5 flex-shrink-0" />}
    </button>
  );
}

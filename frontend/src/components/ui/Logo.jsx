import React from 'react';
import invityLogoDark from '../../assets/invity-logo-transparent.png';
import invityLogoWhite from '../../assets/invity-logo-white.png';

/**
 * InvitY Official Brand Logo Component
 *
 * Uses the exact official InvitY logo asset provided by the user,
 * preserving original proportions, calligraphy, and elegance.
 *
 * Supports:
 * - variant="dark": Dark Navy (#252B38) calligraphy on Warm Off-White / light backgrounds
 * - variant="light": Warm Off-White (#F9F5F2) calligraphy on Dark Navy backgrounds
 */
export default function Logo({
  variant = 'dark', // 'dark' (navy on light) | 'light' (white/cream on dark)
  size = 'md', // 'sm', 'md', 'lg', 'xl'
  showSubtitle = false,
  className = '',
  onClick
}) {
  // Height classes that give comfortable, prominent, non-cramped visibility
  const sizeClasses = {
    sm: 'h-8 sm:h-9',
    md: 'h-10 sm:h-12',
    lg: 'h-14 sm:h-16',
    xl: 'h-20 sm:h-24'
  }[size] || 'h-10 sm:h-12';

  const logoSrc = variant === 'light' ? invityLogoWhite : invityLogoDark;

  const handleKeyDown = (e) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      className={`inline-flex flex-col items-center justify-center select-none rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-invity-navy/30 ${className} ${
        onClick ? 'cursor-pointer transition-transform duration-200 hover:scale-[1.02]' : ''
      }`}
      aria-label="InvitY Digital Invitations"
    >
      <img
        src={logoSrc}
        alt="InvitY — Digital Invitations"
        className={`${sizeClasses} w-auto object-contain transition-opacity duration-200 hover:opacity-95`}
        loading="eager"
      />
      {showSubtitle && (
        <span
          className={`text-[9px] sm:text-[10px] font-sans font-medium tracking-[0.28em] uppercase -mt-1 ${
            variant === 'light' ? 'text-invity-cream/80' : 'text-invity-navy/75'
          }`}
        >
          Digital Invitations
        </span>
      )}
    </div>
  );
}

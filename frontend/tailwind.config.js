/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        invity: {
          navy: '#252B38',             // Official Dark Navy
          'navy-dark': '#1A1F29',       // Deep luxury navy background
          'navy-card': '#2D3444',       // Elevated dark surface
          'navy-light': '#394256',      // Subtle dark hover
          'navy-border': 'rgba(255, 255, 255, 0.12)',
          cream: '#F9F5F2',            // Official Warm Off-White
          'cream-card': '#FFFFFF',      // Crisp card surface
          'cream-secondary': '#F2EDE8', // Soft warm beige tone
          'cream-accent': '#EFE7DE',    // Subtle warm highlight
          gold: '#C2A87E',             // Champagne gold accent
          'gold-hover': '#B2976D',
          border: '#E5DDD5',           // Delicate warm border
          'border-light': 'rgba(229, 221, 213, 0.6)',
          text: '#252B38',             // Primary dark text (navy)
          'text-muted': '#636B78',      // Elegant slate muted
          'text-light': '#8C95A3',      // Soft muted text
          'text-on-dark': '#F9F5F2',    // Luminous text on navy
          'text-muted-on-dark': '#B0B9C9',
        },
        // Backward-compatible alias for existing components
        elaris: {
          bg: '#F9F5F2',               // Warm Off-White
          'bg-secondary': '#F2EDE8',   // Soft beige
          'bg-card': '#FFFFFF',        // Card background
          text: '#252B38',             // Deep navy text
          'text-muted': '#636B78',     // Slate muted text
          'text-light': '#8C95A3',     // Light muted
          accent: '#C2A87E',           // Subtle gold accent
          'accent-hover': '#B2976D',
          'accent-subtle': '#EFE7DE',
          champagne: '#C2A87E',
          border: '#E5DDD5',           // Delicate border
          'border-light': 'rgba(229, 221, 213, 0.6)',
          dark: '#252B38',             // Dark Navy for primary buttons
          'dark-hover': '#1A1F29'      // Deep navy hover
        }
      },
      fontFamily: {
        serif: ['"Noto Serif Armenian"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Noto Sans Armenian"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'invity-soft': '0 4px 20px -2px rgba(37, 43, 56, 0.05)',
        'invity-card': '0 12px 32px -8px rgba(37, 43, 56, 0.08)',
        'invity-hover': '0 20px 44px -10px rgba(37, 43, 56, 0.14)',
        'invity-dark': '0 16px 40px -10px rgba(0, 0, 0, 0.35)',
        'invity-glow': '0 0 35px -5px rgba(194, 168, 126, 0.25)',
        // Alias
        'elaris-soft': '0 4px 20px -2px rgba(37, 43, 56, 0.05)',
        'elaris-card': '0 12px 32px -8px rgba(37, 43, 56, 0.08)',
        'elaris-hover': '0 20px 44px -10px rgba(37, 43, 56, 0.14)',
        'elaris-dropdown': '0 16px 36px -8px rgba(37, 43, 56, 0.16), 0 4px 12px rgba(0, 0, 0, 0.04)',
      },
      animation: {
        'fade-in': 'fadeIn 0.35s ease-out forwards',
        'slide-down': 'slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-left': 'slideLeft 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-delayed': 'floatSlow 7s ease-in-out 2s infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSubtle: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}

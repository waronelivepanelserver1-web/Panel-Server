/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        slate: {
          950: '#0a0a0f',
          900: '#0f1117',
          850: '#141820',
          800: '#1a1f2e',
          750: '#202738',
          700: '#2a3142',
        },
        fantasy: {
          gold: '#d4a017',
          cyan: '#22d3ee',
          purple: '#a855f7',
        },
      },
      boxShadow: {
        'glow-gold': '0 0 28px rgba(212, 160, 23, 0.2), inset 0 1px 0 rgba(251, 191, 36, 0.14)',
        'glow-cyan': '0 0 28px rgba(34, 211, 238, 0.16), inset 0 1px 0 rgba(34, 211, 238, 0.12)',
        'glow-purple': '0 0 28px rgba(168, 85, 247, 0.18), inset 0 1px 0 rgba(168, 85, 247, 0.12)',
        'glow-red': '0 0 20px rgba(239, 68, 68, 0.14)',
        'panel-deep':
          '0 2px 4px rgba(0, 0, 0, 0.35), 0 16px 48px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
        'panel-float':
          '0 4px 12px rgba(0, 0, 0, 0.4), 0 24px 64px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        'panel-elevated':
          '0 8px 24px rgba(0, 0, 0, 0.45), 0 32px 80px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.07)',
      },
      animation: {
        fadeIn: 'fadeIn 0.3s ease-out',
        slideIn: 'slideIn 0.4s ease-out',
        scaleIn: 'scaleIn 0.3s ease-out',
        slideUp: 'slideUp 0.4s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(-10px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
      backgroundImage: {
        'fantasy-vignette':
          'radial-gradient(ellipse 90% 80% at 50% 45%, transparent 0%, rgba(0, 0, 0, 0.4) 55%, rgba(0, 0, 0, 0.82) 100%)',
        'fantasy-vignette-strong':
          'radial-gradient(ellipse 100% 90% at 50% 50%, transparent 0%, rgba(0, 0, 0, 0.55) 60%, rgba(0, 0, 0, 0.92) 100%)',
        'fantasy-atmosphere':
          'radial-gradient(ellipse 70% 55% at 50% 38%, rgba(18, 32, 54, 0.55) 0%, transparent 70%), radial-gradient(ellipse 120% 80% at 50% -20%, rgba(88, 28, 135, 0.14) 0%, transparent 52%), radial-gradient(ellipse 80% 60% at 100% 50%, rgba(212, 160, 23, 0.07) 0%, transparent 48%), radial-gradient(ellipse 80% 60% at 0% 80%, rgba(34, 211, 238, 0.05) 0%, transparent 48%)',
        'fantasy-abyss':
          'linear-gradient(180deg, #05070d 0%, #080d16 40%, #0b1220 100%), radial-gradient(ellipse 85% 65% at 50% 32%, rgba(22, 36, 58, 0.45) 0%, transparent 68%)',
        'fantasy-grain':
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
        'radial-gradient-dark': 'radial-gradient(ellipse at top, #141c2e 0%, #05070d 65%)',
        'radial-gradient-gold': 'radial-gradient(ellipse at top, rgba(251,191,36,0.12) 0%, transparent 50%)',
      },
      transitionDuration: {
        fantasy: '280ms',
      },
    },
  },
  plugins: [],
};

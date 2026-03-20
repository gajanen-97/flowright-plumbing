/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1e3a5f',
        'primary-dark': '#152b47',
        'primary-light': '#2a4f80',
        cta: '#f47920',
        'cta-dark': '#d4621a',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #1e3a5f 0%, #152b47 60%, #0d1f33 100%)',
        'pipe-divider': 'repeating-linear-gradient(90deg, #f47920 0px, #f47920 20px, transparent 20px, transparent 30px)',
      },
      keyframes: {
        pulseRing: {
          '0%': { boxShadow: '0 0 0 0 rgba(244, 121, 32, 0.7)' },
          '70%': { boxShadow: '0 0 0 20px rgba(244, 121, 32, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(244, 121, 32, 0)' },
        },
        pulseRingRed: {
          '0%': { boxShadow: '0 0 0 0 rgba(220, 38, 38, 0.7)' },
          '70%': { boxShadow: '0 0 0 20px rgba(220, 38, 38, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(220, 38, 38, 0)' },
        },
      },
      animation: {
        'pulse-ring': 'pulseRing 2s ease-out infinite',
        'pulse-ring-red': 'pulseRingRed 2s ease-out infinite',
      },
    },
  },
  plugins: [],
}

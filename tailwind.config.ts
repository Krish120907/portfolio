import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Winter night dark background hierarchy
        canvas: '#090d18',      // deep midnight navy
        panel: '#0f1526',       // dark navy panel
        surface: '#162038',     // elevated navy graphite
        border: '#1e2d4a',      // refined subtle winter border
        'border-active': '#2e4570',

        // Accents — kept warm but set against icy backdrop
        rust: '#d96846',
        clay: '#c85a32',
        cobalt: '#3a86c8',
        'cobalt-deep': '#2a6496',
        sage: '#78927a',
        ochre: '#d4a359',
        slate: '#60728c',

        // Icy highlight colours
        frost: '#c8deff',       // soft ice blue-white
        'ice-dim': '#7aa8d8',   // muted icy blue

        // High contrast editorial text
        'txt-primary': '#eef2ff',
        'txt-secondary': '#8ea6c8',
        'txt-muted': '#4d6480',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        display: ['"Syne"', '"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'morph-slow': 'morphShape 18s ease-in-out infinite alternate',
        'morph-medium': 'morphShape 14s ease-in-out infinite alternate-reverse',
        'morph-fast': 'morphShape 10s ease-in-out infinite alternate',
        'float-slow': 'floatSubtle 6s ease-in-out infinite',
        'float-mid': 'floatSubtle 4s ease-in-out infinite',
        'shimmer': 'shimmerSlide 2.5s linear infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'scan-line': 'scanLine 3s ease-in-out infinite',
        'gradient-x': 'gradientShift 6s ease-in-out infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        morphShape: {
          '0%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '25%': { borderRadius: '40% 70% 60% 30% / 40% 50% 60% 70%' },
          '50%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
          '75%': { borderRadius: '70% 30% 40% 60% / 60% 40% 70% 30%' },
          '100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
        },
        floatSubtle: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-8px) rotate(1deg)' },
          '66%': { transform: 'translateY(-4px) rotate(-0.5deg)' },
        },
        shimmerSlide: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(400%)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config

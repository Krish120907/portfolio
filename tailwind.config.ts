import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Matte dark background hierarchy
        canvas: '#0f1013',      // deep matte obsidian
        panel: '#16181d',       // solid matte slate-black
        surface: '#1e2128',     // elevated matte graphite
        border: '#2a2e39',      // refined subtle border
        'border-active': '#444a5b',

        // Solid matte accents - strictly no neon, no glassy sheen
        rust: '#d96846',        // matte terra cotta / rust
        clay: '#c85a32',        // deep clay
        sage: '#78927a',        // matte muted sage / moss green
        ochre: '#d4a359',       // matte warm ochre / mustard
        slate: '#60728c',       // matte dusk steel blue

        // High contrast editorial text
        'txt-primary': '#f1f2f6',
        'txt-secondary': '#a0a6b5',
        'txt-muted': '#686e7e',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        display: ['"Syne"', '"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // v2.0 LOCKED PALETTES (Apr 2026)
      // KHADANE™ = 5 colours · MLS = 8 colours · Quarry Gold shared
      colors: {
        // KHADANE™ v1.0 (5 colours)
        obsidian: '#111111',
        'stone-linen': '#E8E3D7',
        tobacco: '#3D2B1A',
        'quarry-gold': '#B8962E',
        'warm-white': '#F0EDE6',

        // MLS v1.0 (8 colours) — parent-house surfaces only
        'mls-sandstone-cream': '#EEEBE0',
        'mls-tobacco': '#4A3520',
        'mls-slate-grey': '#999690',
        'mls-deep-brown': '#1A1410',
        'mls-bracket-gold': '#C8A84B',
        'mls-rust-earth': '#7A5038',
        'mls-buff-sand': '#C8B48A',

        // Functional shades
        'obsidian-soft': '#1A1A1A',
        'gold-soft': '#C8A84B',
        'gold-bright': '#D4B14A',
        graphite: '#2C2C2C',
        slate: '#666666',
        'slate-light': '#999999',
        bone: '#D9D4C7',
      },

      fontFamily: {
        display: ['var(--font-cormorant)', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['var(--font-montserrat)', 'Montserrat', '-apple-system', 'sans-serif'],
        mono: ['var(--font-jetbrains)', '"JetBrains Mono"', 'Menlo', 'monospace'],
        devanagari: ['"Kohinoor Devanagari"', '"Cormorant Garamond"', 'serif'],
      },

      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.05em' }],
        'sm': ['0.875rem', { lineHeight: '1.4rem' }],
        'base': ['1rem', { lineHeight: '1.7rem' }],
        'lg': ['1.125rem', { lineHeight: '1.85rem' }],
        'xl': ['1.25rem', { lineHeight: '1.9rem' }],
        '2xl': ['1.5rem', { lineHeight: '2.1rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.3rem' }],
        '4xl': ['2.5rem', { lineHeight: '1.15' }],
        '5xl': ['3.25rem', { lineHeight: '1.1' }],
        '6xl': ['4rem', { lineHeight: '1.05' }],
        '7xl': ['5.5rem', { lineHeight: '1' }],
        '8xl': ['7rem', { lineHeight: '0.95' }],
        '9xl': ['9rem', { lineHeight: '0.9' }],
      },

      letterSpacing: {
        'tightest': '-0.04em',
        'tighter': '-0.02em',
        'tight': '-0.01em',
        'normal': '0',
        'wide': '0.025em',
        'wider': '0.08em',
        'widest': '0.15em',
        'eyebrow': '0.18em',
        'mark': '0.22em',
      },

      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
        '42': '10.5rem',
        '50': '12.5rem',
        '60': '15rem',
        '70': '17.5rem',
        '88': '22rem',
      },

      maxWidth: {
        'editorial': '42rem',
        'measure': '36rem',
        'container': '88rem',
        'wide': '96rem',
      },

      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '1000': '1000ms',
        '1200': '1200ms',
        '1500': '1500ms',
        '2000': '2000ms',
      },

      transitionTimingFunction: {
        'editorial': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'enter': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },

      animation: {
        'fade-up': 'fadeUp 800ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 1200ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'reveal-x': 'revealX 1000ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'reveal-y': 'revealY 1100ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'marquee': 'marquee 70s linear infinite',
        'word-rise': 'wordRise 1100ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },

      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        revealX: {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0 0 0)' },
        },
        revealY: {
          '0%': { clipPath: 'inset(100% 0 0 0)' },
          '100%': { clipPath: 'inset(0 0 0 0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        wordRise: {
          '0%': { transform: 'translateY(110%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

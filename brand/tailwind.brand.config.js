/** @type {import('tailwindcss').Config} */

// ─────────────────────────────────────────────
// Uraan AI — Tailwind Brand Config v1.0
// Command the Uncharted.
//
// Usage: import this file and spread/merge into
// your main tailwind.config.js:
//
//   const brand = require('./tailwind.brand.config')
//   module.exports = { ...brand, content: [...] }
//
// Or extend:
//   theme: { extend: { ...brand.theme.extend } }
// ─────────────────────────────────────────────

module.exports = {
  theme: {
    extend: {

      // ── Colors ──────────────────────────────
      colors: {

        // Accent — Arctic White
        accent: {
          DEFAULT:  '#C8D8E8',
          hover:    '#D8E6F2',
          pressed:  '#B0C4D8',
          on:       '#0F1623',   // text/icon ON accent bg
        },

        // Dark mode surfaces (ENGAGE product)
        dark: {
          bg:         '#0F1623',   // Slate Navy
          surface:    '#141D2E',   // Deep Panel
          surface2:   '#1A2540',
          surface3:   '#202D4D',
          border:     '#2A3A5C',
          text: {
            primary:   '#E8EDF5',  // Frost White
            secondary: '#9AAAC8',
            muted:     '#6B7FA3',
            accent:    '#C8D8E8',
          },
        },

        // Light mode surfaces (uraanai.com)
        light: {
          bg:         '#F0F2F0',   // Tactical Linen
          surface:    '#FFFFFF',
          surface2:   '#F4F6F4',
          border:     '#D8DCD8',
          text: {
            primary:   '#0F1623',  // Slate Navy
            secondary: '#5A6464',
            muted:     '#8A9494',
            accent:    '#3A5A7A',  // darkened for WCAG AA
          },
        },

        // Operational / status
        signal: {
          green:      '#00E87F',   // operational ready
          amber:      '#E8A020',   // warning / degraded
          red:        '#E84040',   // critical / threat
          blue:       '#4A9FD4',   // informational / ISR
        },
      },

      // ── Typography ──────────────────────────
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        heading: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body:    ['"Inter"',         'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        sans:    ['"Inter"',         'system-ui', 'sans-serif'],
      },

      fontWeight: {
        display:    '800',
        heading:    '700',
        subheading: '500',
        body:       '400',
        strong:     '500',
      },

      fontSize: {
        // Marketing scale
        'display': ['72px', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '800' }],
        'h1':      ['56px', { lineHeight: '1.1',  letterSpacing: '-0.025em', fontWeight: '800' }],
        'h2':      ['40px', { lineHeight: '1.15', letterSpacing: '-0.02em',  fontWeight: '700' }],
        'h3':      ['28px', { lineHeight: '1.25', letterSpacing: '-0.015em', fontWeight: '700' }],
        'h4':      ['20px', { lineHeight: '1.3',  letterSpacing: '-0.01em',  fontWeight: '500' }],
        'h5':      ['16px', { lineHeight: '1.4',  letterSpacing: '0',        fontWeight: '500' }],
        'body-lg': ['18px', { lineHeight: '1.75', letterSpacing: '0' }],
        'body-sm': ['14px', { lineHeight: '1.6',  letterSpacing: '0' }],
        'caption': ['12px', { lineHeight: '1.4',  letterSpacing: '0.01em' }],
        'label':   ['11px', { lineHeight: '1',    letterSpacing: '0.12em' }],
        // Product UI scale
        'ui-heading': ['13px', { lineHeight: '1.3', fontWeight: '700' }],
        'ui-label':   ['11px', { lineHeight: '1',   letterSpacing: '0.10em' }],
        'ui-body':    ['13px', { lineHeight: '1.6' }],
        'ui-data':    ['13px', { lineHeight: '1.4', fontWeight: '500' }],
        'ui-status':  ['10px', { lineHeight: '1',   letterSpacing: '0.14em' }],
      },

      // ── Spacing ─────────────────────────────
      // Extends Tailwind's default scale
      spacing: {
        '18': '72px',
        '22': '88px',
        '30': '120px',
        '34': '136px',
        '38': '152px',
        '42': '168px',
        '50': '200px',
        '60': '240px',
        '68': '272px',
        '76': '304px',
        '88': '352px',
        '100': '400px',
        '112': '448px',
        '128': '512px',
      },

      // ── Border Radius ───────────────────────
      borderRadius: {
        'sm':   '4px',
        'md':   '8px',
        'lg':   '12px',
        'xl':   '16px',
        '2xl':  '24px',
        '3xl':  '32px',
        'full': '9999px',
      },

      // ── Box Shadow ──────────────────────────
      boxShadow: {
        // Dark mode
        'dark-sm': '0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3)',
        'dark-md': '0 4px 12px rgba(0,0,0,0.5), 0 2px 4px rgba(0,0,0,0.3)',
        'dark-lg': '0 16px 40px rgba(0,0,0,0.6), 0 4px 8px rgba(0,0,0,0.3)',
        // Light mode
        'light-sm': '0 1px 3px rgba(15,22,35,0.06), 0 1px 2px rgba(15,22,35,0.04)',
        'light-md': '0 4px 12px rgba(15,22,35,0.08), 0 2px 4px rgba(15,22,35,0.04)',
        'light-lg': '0 16px 40px rgba(15,22,35,0.10), 0 4px 8px rgba(15,22,35,0.06)',
      },

      // ── Max Width ───────────────────────────
      maxWidth: {
        'content': '1280px',
        'prose':   '720px',
        'narrow':  '560px',
      },

      // ── Animation / Transition ──────────────
      transitionTimingFunction: {
        'brand-default': 'cubic-bezier(0.25, 0.1, 0.25, 1)',
        'brand-out':     'cubic-bezier(0.0, 0, 0.2, 1)',
        'brand-in':      'cubic-bezier(0.4, 0, 1, 1)',
        'brand-sharp':   'cubic-bezier(0.4, 0, 0.6, 1)',
      },

      transitionDuration: {
        '80':  '80ms',
        '150': '150ms',
        '250': '250ms',
        '400': '400ms',
      },

      // ── Screens ─────────────────────────────
      screens: {
        'sm':  '640px',
        'md':  '768px',
        'lg':  '1024px',
        'xl':  '1280px',
        '2xl': '1536px',
      },

    },
  },

  // ── Plugins ───────────────────────────────────
  plugins: [
    // Utility for uppercase tracking labels
    function({ addUtilities }) {
      addUtilities({
        '.text-label': {
          fontSize: '11px',
          fontWeight: '500',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          fontFamily: '"Inter", system-ui, sans-serif',
        },
        '.text-ui-status': {
          fontSize: '10px',
          fontWeight: '500',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          fontFamily: '"Inter", system-ui, sans-serif',
        },
        '.text-mono-data': {
          fontFamily: '"JetBrains Mono", "Fira Code", monospace',
          fontSize: '13px',
          fontWeight: '500',
          letterSpacing: '0',
        },
        '.surface-dark': {
          backgroundColor: '#141D2E',
          border: '1px solid #2A3A5C',
          borderRadius: '12px',
        },
        '.surface-light': {
          backgroundColor: '#FFFFFF',
          border: '1px solid #D8DCD8',
          borderRadius: '12px',
          boxShadow: '0 1px 4px rgba(15,22,35,0.06)',
        },
        '.btn-primary-dark': {
          backgroundColor: '#C8D8E8',
          color: '#0F1623',
          fontFamily: '"Inter", system-ui, sans-serif',
          fontWeight: '500',
          fontSize: '14px',
          padding: '10px 20px',
          borderRadius: '8px',
          border: 'none',
          cursor: 'pointer',
          transition: 'background-color 150ms cubic-bezier(0.25,0.1,0.25,1)',
          '&:hover': { backgroundColor: '#D8E6F2' },
          '&:active': { backgroundColor: '#B0C4D8' },
        },
        '.btn-primary-light': {
          backgroundColor: '#0F1623',
          color: '#F0F2F0',
          fontFamily: '"Inter", system-ui, sans-serif',
          fontWeight: '500',
          fontSize: '14px',
          padding: '10px 20px',
          borderRadius: '8px',
          border: 'none',
          cursor: 'pointer',
          transition: 'background-color 150ms cubic-bezier(0.25,0.1,0.25,1)',
          '&:hover': { backgroundColor: '#141D2E' },
        },
        '.badge-success': {
          backgroundColor: 'rgba(0,232,127,0.12)',
          color: '#00E87F',
        },
        '.badge-warning': {
          backgroundColor: 'rgba(232,160,32,0.12)',
          color: '#E8A020',
        },
        '.badge-danger': {
          backgroundColor: 'rgba(232,64,64,0.12)',
          color: '#E84040',
        },
        '.badge-info': {
          backgroundColor: 'rgba(74,159,212,0.12)',
          color: '#4A9FD4',
        },
        '.badge-neutral': {
          backgroundColor: 'rgba(200,216,232,0.12)',
          color: '#C8D8E8',
        },
      });
    },
  ],
};

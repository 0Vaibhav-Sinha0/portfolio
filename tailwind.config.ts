import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      /* Custom colors based on design system */
      colors: {
        bg: {
          primary: '#0a0a0a',
          secondary: '#121212',
          tertiary: '#1a1a1a',
        },
        text: {
          primary: '#e5e5e5',
          secondary: '#a3a3a3',
          tertiary: '#8a8a8a',
        },
        border: {
          default: '#2a2a2a',
        },
        accent: {
          DEFAULT: '#3b82f6',
          dark: '#1e40af',
          light: '#60a5fa',
        },
        semantic: {
          success: '#10b981',
          warning: '#f59e0b',
          critical: '#ef4444',
        },
      },

      /* Typography scale (1.125 ratio) */
      fontSize: {
        '2xs': ['12px', { lineHeight: '16px' }],
        'xs': ['14px', { lineHeight: '20px' }],
        'sm': ['16px', { lineHeight: '24px' }],
        'base': ['16px', { lineHeight: '24px' }],
        'lg': ['18px', { lineHeight: '28px' }],
        'xl': ['20px', { lineHeight: '28px' }],
        '2xl': ['24px', { lineHeight: '32px' }],
        '3xl': ['32px', { lineHeight: '40px' }],
        '4xl': ['42px', { lineHeight: '50px' }],
        '5xl': ['48px', { lineHeight: '56px' }],
      },

      /* Spacing scale (8px base) */
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
        '3xl': '64px',
        '4xl': '96px',
      },

      /* Font families */
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', '"Roboto"', '"Oxygen"', '"Ubuntu"', '"Cantarell"', '"Fira Sans"', '"Droid Sans"', '"Helvetica Neue"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"SF Mono"', '"Monaco"', '"Inconsolata"', '"Fira Code"', 'monospace'],
      },

      /* Custom shadows */
      boxShadow: {
        'sm': '0 1px 2px rgba(0, 0, 0, 0.1)',
        'md': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'lg': '0 10px 15px rgba(0, 0, 0, 0.1)',
        'xl': '0 20px 25px rgba(0, 0, 0, 0.1)',
        'elevation': '0 10px 25px rgba(0, 0, 0, 0.15)',
      },

      /* Transitions and animations */
      transitionDuration: {
        'fast': '150ms',
        'base': '300ms',
        'slow': '500ms',
      },

      /* Breakpoints */
      screens: {
        'xs': '320px',
        'sm': '640px',
        'md': '1024px',
        'lg': '1440px',
        'xl': '1920px',
      },

      /* Max width for content */
      maxWidth: {
        'content': '1200px',
      },

      /* Border radius */
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
    },
  },
  plugins: [],
};

export default config;

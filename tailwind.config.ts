import type { Config } from 'tailwindcss';

/**
 * AISO Learn Brand Bible tokens.
 * Base: navy `#0A1628` (AISO Group system color).
 * Accent: violet `#8B5CF6` (AISO Learn).
 * Secondary accent: emerald (reserved for success/green scorecard band).
 * Final token set will come from brand-ambassador Phase 2 handoff.
 */
const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A1628',
          50: '#E6E9EE',
          100: '#C4CBD6',
          500: '#1A2B46',
          900: '#0A1628',
        },
        violet: {
          DEFAULT: '#8B5CF6',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
        },
        emerald: {
          DEFAULT: '#10B981',
        },
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '16px',
        md: '40px',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1200px',
        '2xl': '1200px',
      },
    },
    extend: {
      colors: {
        ground: '#F3F7F5',
        surface: '#FFFFFF',
        ink: '#12302A',
        'ink-muted': '#4A6159',
        accent: '#0E7C66',
        'accent-pressed': '#0B6B58',
        'accent-soft': '#DDF1EA',
        'on-accent': '#FFFFFF',
        border: {
          DEFAULT: '#DCE6E2',
          soft: '#E3ECE8',
          strong: '#C9D8D2',
        },
        'warning-bg': '#FFF1D6',
        'warning-ink': '#7A4B00',
        'warning-ink-strong': '#5E3A00',
        'success-bg': '#DDF4E6',
        'success-ink': '#14633A',
        deep: '#1B3A32',
      },
      borderRadius: {
        sm: '12px',
        button: '16px',
        card: '20px',
        'card-lg': '26px',
        pill: '999px',
      },
      fontFamily: {
        sans: [
          'DM Sans',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'sans-serif',
        ],
      },
      fontSize: {
        h1: [
          '56px',
          {
            lineHeight: '62px',
            fontWeight: '700',
          },
        ],
        'h1-mobile': [
          '34px',
          {
            lineHeight: '40px',
            fontWeight: '700',
          },
        ],
        h2: [
          '40px',
          {
            lineHeight: '46px',
            fontWeight: '700',
          },
        ],
        'h2-mobile': [
          '28px',
          {
            lineHeight: '34px',
            fontWeight: '700',
          },
        ],
        h3: [
          '22px',
          {
            lineHeight: '28px',
            fontWeight: '700',
          },
        ],
        lead: [
          '20px',
          {
            lineHeight: '30px',
            fontWeight: '400',
          },
        ],
        body: [
          '16px',
          {
            lineHeight: '24px',
            fontWeight: '400',
          },
        ],
        small: [
          '14px',
          {
            lineHeight: '20px',
            fontWeight: '400',
          },
        ],
      },
      minHeight: {
        touch: '44px',
      },
      minWidth: {
        touch: '44px',
      },
    },
  },
  plugins: [],
} satisfies Config

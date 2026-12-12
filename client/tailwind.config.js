/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#06B6D4', dark: '#22D3EE' },
        secondary: { DEFAULT: '#14B8A6', dark: '#0D9488' },
        accent: { DEFAULT: '#F43F5E', dark: '#FB7185' },
        background: { DEFAULT: '#FFFFFF', dark: '#0F172A' },
        surface: { DEFAULT: '#F8FAFC', dark: '#1E293B' },
        'surface-hover': { DEFAULT: '#F1F5F9', dark: '#334155' },
        success: { DEFAULT: '#10B981', dark: '#34D399' },
        warning: { DEFAULT: '#F59E0B', dark: '#FBBF24' },
        error: { DEFAULT: '#EF4444', dark: '#F87171' },
        'text-primary': { DEFAULT: '#0F172A', dark: '#F8FAFC' },
        'text-secondary': { DEFAULT: '#475569', dark: '#94A3B8' },
        'text-muted': { DEFAULT: '#94A3B8', dark: '#475569' },
        border: { DEFAULT: '#E2E8F0', dark: '#334155' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        display: ['2.5rem', { lineHeight: '1.2', fontWeight: '700' }],
        h1: ['1.875rem', { lineHeight: '1.25', fontWeight: '700' }],
        h2: ['1.5rem', { lineHeight: '1.33', fontWeight: '600' }],
        h3: ['1.25rem', { lineHeight: '1.4', fontWeight: '600' }],
        lg: ['1.125rem', { lineHeight: '1.5', fontWeight: '500' }],
        base: ['1rem', { lineHeight: '1.5', fontWeight: '400' }],
        sm: ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
        xs: ['0.75rem', { lineHeight: '1.4', fontWeight: '400' }],
        metric: ['1.5rem', { lineHeight: '1.1', fontWeight: '700', fontFamily: 'JetBrains Mono, ui-monospace, monospace' }],
      },
      spacing: {
        1: '0.25rem',
        2: '0.5rem',
        3: '0.75rem',
        4: '1rem',
        5: '1.25rem',
        6: '1.5rem',
        8: '2rem',
      },
      borderRadius: {
        sm: '6px',
        md: '12px',
        lg: '16px',
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
      },
    },
  },
  plugins: [],
}

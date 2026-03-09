/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy:  { DEFAULT: '#0D2545', dark: '#091C38', light: '#1B3A6B' },
        teal:  { DEFAULT: '#1A7A6E', dark: '#0E5A50', light: '#EBF4F5' },
        cyan:  { DEFAULT: '#2DC5B5', light: '#E0F4F7' },
        steel: { DEFAULT: '#4A90D9', light: '#EFF6FF' },
        slate: '#2C3E50',
        muted: '#6B7B8D',
        page:  '#F7FAFB',
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        body:    ['DM Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(13,37,69,0.08)',
        'card-hover': '0 6px 24px rgba(13,37,69,0.14)',
      },
    },
  },
  plugins: [],
}

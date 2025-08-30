/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui']
      },
      colors: {
        brand: {
          50: '#eef6ff',
          100: '#d9ecff',
          200: '#b9dcff',
          300: '#8cc6ff',
          400: '#55a8ff',
          500: '#2a88ff',
          600: '#1168e6',
          700: '#0a51b4',
          800: '#0d448f',
          900: '#103b74'
        },
        neutral: {
          25: '#fafafa',
          50: '#f5f5f6',
          100: '#ececed',
          200: '#dfe0e1'
        },
        accent: {
          500: '#115ea3',
          600: '#0f4f89'
        }
      },
      boxShadow: {
        card: '0 4px 14px -4px rgba(0,0,0,0.08),0 2px 4px -2px rgba(0,0,0,0.06)',
        soft: '0 1px 2px 0 rgba(0,0,0,0.05),0 0 0 1px rgba(0,0,0,0.04)',
        inset: 'inset 0 1px 0 0 rgba(255,255,255,0.6)'
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(145deg,#f6f9ff 0%,#f2f5ff 38%,#f5f3ff 70%,#f1f7ff 100%)',
        'hero-radial': 'radial-gradient(circle at 25% 20%, rgba(80,160,255,0.18), transparent 60%), radial-gradient(circle at 85% 65%, rgba(120,90,255,0.15), transparent 70%)'
      }
    }
  },
  plugins: [],
};

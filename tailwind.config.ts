import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        citamo: {
          coral: '#FF6B6B',
          'coral-soft': '#FF8585',
          'coral-dark': '#E55555',
          teal: '#43D9AD',
          'teal-soft': '#6FE5C2',
          'teal-dark': '#2BB896',
          surface: '#0B0B14',
          card: '#13131E',
          hover: '#1A1A2A',
          border: '#1F1F32',
          ink: '#F5F5FF',
          muted: '#8888A0',
          faint: '#55556A',
          base: '#FAFAFF',
        },
        success: '#22C55E',
        warning: '#FBBF24',
        danger: '#EF4444',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      fontWeight: {
        light: '300',
        normal: '400',
        semibold: '600',
        extrabold: '800',
      },
      borderRadius: {
        xl: '12px',
        '2xl': '16px',
        '3xl': '20px',
      },
    },
  },
  plugins: [],
}

export default config

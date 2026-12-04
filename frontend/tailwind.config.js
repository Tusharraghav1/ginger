/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#080808',
          secondary: '#15110C',
          card: '#1B150F',
          surface: '#221B13',
          elevated: '#2A2218'
        },
        gold: {
          light: '#F5D36D',
          DEFAULT: '#D9A92E',
          dark: '#B3861B',
          muted: '#8A6A1D'
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#C7C0B4',
          muted: '#8F877C'
        },
        border: {
          gold: '#55401C',
          subtle: '#332712',
          light: 'rgba(217, 169, 46, 0.25)'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 25px rgba(217, 169, 46, 0.25)',
        'gold-glow-lg': '0 0 40px rgba(217, 169, 46, 0.35)',
        'luxury-card': '0 10px 30px -10px rgba(0, 0, 0, 0.7), 0 0 1px 1px #55401C',
        'luxury-card-hover': '0 20px 40px -15px rgba(0, 0, 0, 0.8), 0 0 20px rgba(217, 169, 46, 0.25), 0 0 1px 1px #D9A92E'
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F5D36D 0%, #D9A92E 50%, #B3861B 100%)',
        'gold-gradient-radial': 'radial-gradient(circle at center, #F5D36D 0%, #D9A92E 60%, #B3861B 100%)',
        'dark-gradient': 'linear-gradient(180deg, #080808 0%, #15110C 100%)',
        'card-gradient': 'linear-gradient(145deg, #1C160F 0%, #110E0A 100%)'
      }
    },
  },
  plugins: [],
}

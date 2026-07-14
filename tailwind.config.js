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
          primary: '#0A0A0A',
          secondary: '#111111',
          card: '#151515',
          border: '#1E1E1E',
        },
        nvidia: {
          green: '#76B900',
          glow: '#76B90033',
          light: '#8FD000',
          dark: '#5A8A00',
          muted: '#4A7A00',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#A0A0A0',
          muted: '#606060',
        }
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'glow-pulse': 'glowPulse 2s ease-in-out infinite alternate',
        'scan-line': 'scanLine 3s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'typewriter': 'typewriter 2s steps(40) forwards',
      },
      keyframes: {
        glowPulse: {
          '0%': { boxShadow: '0 0 5px #76B90033, 0 0 10px #76B90022' },
          '100%': { boxShadow: '0 0 20px #76B90066, 0 0 40px #76B90033' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'grid-pattern': `linear-gradient(rgba(118, 185, 0, 0.03) 1px, transparent 1px), 
                         linear-gradient(90deg, rgba(118, 185, 0, 0.03) 1px, transparent 1px)`,
        'hero-gradient': 'radial-gradient(ellipse at top left, #76B90015 0%, transparent 50%)',
        'card-gradient': 'linear-gradient(135deg, #151515 0%, #111111 100%)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      boxShadow: {
        'nvidia': '0 0 20px #76B90033, 0 0 40px #76B90011',
        'nvidia-sm': '0 0 10px #76B90044',
        'card': '0 4px 24px rgba(0,0,0,0.5)',
      }
    },
  },
  plugins: [],
}

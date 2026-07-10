/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0E0F13',
        surface: '#181A20',
        surface2: '#20232B',
        border: '#2A2D38',
        ink: '#F0F2FA',
        muted: '#7A7F94',
        green: '#00E5A0',
        amber: '#FFB800',
        red: '#FF4D6A',
        blue: '#4D8EFF',
        purple: '#A855F7',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(0,229,160,0.35)',
        glowAmber: '0 0 24px rgba(255,184,0,0.35)',
        glowBlue: '0 0 24px rgba(77,142,255,0.35)',
        glowPurple: '0 0 24px rgba(168,85,247,0.35)',
        glowRed: '0 0 24px rgba(255,77,106,0.35)',
      },
      keyframes: {
        popIn: {
          '0%': { transform: 'scale(0.6)', opacity: '0' },
          '60%': { transform: 'scale(1.08)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        floatUp: {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '100%': { transform: 'translateY(-40px)', opacity: '0' },
        },
      },
      animation: {
        popIn: 'popIn 0.4s ease-out',
        floatUp: 'floatUp 1.2s ease-out forwards',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Paleta "playmat": fundo quase-preto com tom violeta,
        // superfícies em ardósia e um único acento em latão (referência
        // aos símbolos de mana incolor / artefato do jogo).
        night: {
          950: '#0B0A12',
          900: '#121019',
          800: '#1A1724',
          700: '#241F31',
          600: '#332C42',
        },
        brass: {
          400: '#E4C874',
          500: '#C9A227',
          600: '#A6821B',
        },
        parchment: '#EDE6D6',
        mana: {
          w: '#F8F6D8',
          u: '#4FA6DE',
          b: '#8B7FA8',
          r: '#E8654B',
          g: '#4F9A6A',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 8px 30px -10px rgba(0,0,0,0.6)',
        glow: '0 0 0 1px rgba(201,162,39,0.35), 0 0 24px -4px rgba(201,162,39,0.35)',
      },
      backgroundImage: {
        'frame-gradient':
          'linear-gradient(135deg, #C9A227 0%, #E4C874 25%, #A6821B 50%, #C9A227 75%, #E4C874 100%)',
      },
    },
  },
  plugins: [],
};

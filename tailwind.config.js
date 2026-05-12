export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#19152b',
        teal: '#67c5c5',
        red: '#f64848',
        surface: '#26203a',
        muted: '#a0a0b5',
      },
      boxShadow: {
        soft: '0 20px 55px rgba(9, 12, 35, 0.15)',
      },
    },
  },
  plugins: [],
};

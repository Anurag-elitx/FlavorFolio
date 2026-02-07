export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fff7ed',
          100: '#ffedd5',
          500: '#f97316',
          600: '#ea580c'
        }
      },
      boxShadow: {
        soft: '0 8px 24px rgba(16,24,40,0.06)'
      }
    }
  },
  plugins: []
};

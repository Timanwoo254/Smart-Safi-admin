/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'ss-navy':    '#11144B',
        'ss-navy-dark': '#001955',
        'ss-navy-mid':  '#0D1B3E',
        'ss-blue':    '#1086F4',
        'ss-blue-mid': '#357BD3',
        'ss-blue-light': '#E8F1FD',
        primary: {
          DEFAULT: '#1086F4',
          dark:    '#0A6BC4',
          light:   '#E8F1FD',
          navy:    '#11144B',
        },
        accent: {
          DEFAULT: '#F59E0B',
          light:   '#FEF3C7',
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    }
  },
  plugins: [],
};

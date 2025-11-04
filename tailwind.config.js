/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#ffb020',
          2: '#7c3aed'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        serif: ['Merriweather', 'Georgia', 'serif']
      },
      boxShadow: {
        xlsoft: '0 10px 30px rgba(2,6,23,0.5)'
      }
    }
  },
  plugins: []
}

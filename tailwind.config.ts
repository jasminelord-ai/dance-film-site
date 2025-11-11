
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0b0b0f',
        surface: '#101015',
        line: '#1b1b1f',
        textmuted: '#c9c9d1',
        textsubtle: '#9a9aa3',
        accent: '#F2C200'
      },
      borderRadius: {
        '2xl': '1.25rem'
      }
    },
  },
  plugins: [],
}
export default config

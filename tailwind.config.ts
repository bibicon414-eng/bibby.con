import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-black': '#0A0A0A',
        'midnight-blue': '#0F172A',
        'electric-purple': '#7C3AED',
        'neon-cyan': '#06B6D4',
        'gold-accent': '#F59E0B',
      },
    },
  },
  plugins: [],
}
export default config

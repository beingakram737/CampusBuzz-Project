/** @type {import('tailwindcss').Config} */
export default {
  // Content: Kin files mein Tailwind classes dhundhni hain
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Custom Colors for a modern feel
      colors: {
        primary: "#6366f1", // Modern Indigo
        secondary: "#a855f7", // Modern Purple
        darkBg: "#0f172a", // Slate 900 for dark background
        cardBg: "#1e293b", // Slate 800 for cards
      }
    },
  },
  plugins: [],
}
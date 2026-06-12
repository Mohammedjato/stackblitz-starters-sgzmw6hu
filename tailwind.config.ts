/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#EA7C69", // The active orange button color
        },
        bg: {
          base: "#1F1D2B",     // Deep main screen background
          surface: "#252836",  // Sidebar and food card background
        },
        border: {
          line: "#393C49",     // Soft borders between layout sections
        },
        text: {
          light: "#FFFFFF",    // Clear white text for titles
          muted: "#ABBBC2",    // Subtle gray text for prices/subtitles
        }
      },
    },
  },
  plugins: [],
}
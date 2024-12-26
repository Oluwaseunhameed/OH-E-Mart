/** @type {import('tailwindcss').Config} */
import { withUt } from "uploadthing/tw";

export default withUt({
    darkMode: ["class"],
    content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        parkinsans: ["Parkinsans", "sans-serif"],
      },
      lineHeight: {
        'extra-loose': '2.5',
        '12': '3rem', // Custom line-height
      },
  		colors: {
				'custom-gray-600': "#182b49",
        'custom-gray-700': '#19283E',
				'custom-gray-800': '#121e31',
      },
  	}
  },
  safelist: [
    {
      pattern: /bg-(purple|green|cyan|blue|pink|yellow|red)-300/,
    },
  ],
  plugins: [require("tailwindcss-animate")],
})

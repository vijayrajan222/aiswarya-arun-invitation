import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          800: "#5B0E14",
          900: "#3D060A",
        },
        gold: {
          400: "#F3C65E",
          500: "#D4AF37",
          600: "#AA820A",
        },
        cream: "#FFFDD0",
      },
    },
  },
  plugins: [],
};

export default config;

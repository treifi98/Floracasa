/** @type {import('tailwindcss').Config} */
module.exports = {
   content: [
      "./app/**/*.{js,ts,jsx,tsx,mdx}",
      "./pages/**/*.{js,ts,jsx,tsx,mdx}",
      "./components/**/*.{js,ts,jsx,tsx,mdx}",
   ],
   theme: {
      extend: {
          keyframes: {
            rotates: {
               "0%": { transform: "rotate(0deg)" },
               "100%": { transform: "rotate(360deg)" },
            },
          marquee: {
            '0%': { transform: 'translateX(0)' },
            // Move by exactly half of the track (because we duplicate it)
            '100%': { transform: 'translateX(-50%)' },
          },
         },
         animation: {
            rotates: "rotates 20s linear infinite",
            marquee: 'marquee 30s linear infinite',

         },
      },
   },
   plugins: [],
};

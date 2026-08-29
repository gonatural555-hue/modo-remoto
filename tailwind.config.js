/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cinematic Dark Outdoor - Paleta base
        "dark-base": "#0B0F0E",
        "dark-surface": "#121917",
        "text-primary": "#E6ECE9",
        "text-muted": "#9BA6A1",
        "accent-gold": "#C89B3C",
        "accent-moss": "#3A5F4A",

        // Aliases semánticos para uso común
        background: {
          DEFAULT: "#0B0F0E",
          surface: "#121917",
          primary: "#122220",
        },
        text: {
          primary: "#E6ECE9",
          muted: "#9BA6A1",
        },
        accent: {
          DEFAULT: "#C89B3C",
          moss: "#3A5F4A",
        },

        // Modo Remoto — paleta provisional
        "mr-warm-white": "#F7F3EC",
        "mr-soft-black": "#11110F",
        "mr-sky-blue": "#79C7E8",
        "mr-sunset-orange": "#FF7648",
        "mr-tropical-green": "#356B55",

        // Samuel — paleta editorial (valores alineados, prefijo aislado)
        "sr-warm-white": "#F7F3EC",
        "sr-soft-black": "#11110F",
        "sr-sky-blue": "#79C7E8",
        "sr-sunset-orange": "#FF7648",
        "sr-tropical-green": "#356B55",
      },
      fontFamily: {
        "mr-display": ["var(--font-mr-display)", "system-ui", "sans-serif"],
        "mr-body": ["var(--font-mr-body)", "system-ui", "sans-serif"],
        "mr-accent": ["var(--font-mr-accent)", "cursive"],
        "sr-display": ["var(--font-sr-display)", "system-ui", "sans-serif"],
        "sr-body": ["var(--font-sr-body)", "system-ui", "sans-serif"],
        "sr-accent": ["var(--font-sr-accent)", "cursive"],
      },
      keyframes: {
        "mr-float": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -10px, 0)" },
        },
        "mr-fade-up": {
          from: { opacity: "0", transform: "translate3d(0, 28px, 0)" },
          to: { opacity: "1", transform: "translate3d(0, 0, 0)" },
        },
      },
      animation: {
        "mr-float": "mr-float 8s ease-in-out infinite",
        "mr-fade-up": "mr-fade-up 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "sr-float": "mr-float 8s ease-in-out infinite",
        "sr-fade-up": "mr-fade-up 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
  
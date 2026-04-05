import formPlugin from '@tailwindcss/forms';
import containerQueriesPlugin from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "secondary": "#5e5e5e",
        "on-secondary-container": "#626262",
        "on-error-container": "#93000a",
        "on-primary-fixed-variant": "#004884",
        "surface-container-low": "#f4f3f3",
        "outline": "#717783",
        "surface-dim": "#dadada",
        "inverse-primary": "#a4c9ff",
        "background": "#f9f9f9",
        "on-background": "#1a1c1c",
        "surface-variant": "#e2e2e2",
        "on-secondary-fixed": "#1b1c1c",
        "on-tertiary-container": "#f7feff",
        "surface": "#f9f9f9",
        "secondary-container": "#e1dfdf",
        "on-surface-variant": "#414752",
        "tertiary-container": "#767474",
        "inverse-surface": "#2f3131",
        "on-secondary": "#ffffff",
        "surface-container-lowest": "#ffffff",
        "on-secondary-fixed-variant": "#464747",
        "outline-variant": "#c1c7d4",
        "surface-container": "#eeeeee",
        "tertiary-fixed": "#e5e2e1",
        "inverse-on-surface": "#f1f1f1",
        "on-tertiary": "#ffffff",
        "on-primary-fixed": "#001c39",
        "surface-container-highest": "#e2e2e2",
        "on-surface": "#1a1c1c",
        "on-primary-container": "#fdfcff",
        "secondary-fixed-dim": "#c7c6c6",
        "surface-bright": "#f9f9f9",
        "primary-container": "#1876ce",
        "error": "#ba1a1a",
        "on-tertiary-fixed-variant": "#474646",
        "surface-container-high": "#e8e8e8",
        "primary": "#005da8",
        "tertiary-fixed-dim": "#c8c6c5",
        "tertiary": "#5d5c5b",
        "primary-fixed": "#d4e3ff",
        "on-tertiary-fixed": "#1c1b1b",
        "primary-fixed-dim": "#a4c9ff",
        "secondary-fixed": "#e4e2e2",
        "error-container": "#ffdad6",
        "on-primary": "#ffffff",
        "surface-tint": "#005fac",
        "on-error": "#ffffff"
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
      fontFamily: {
        headline: ["Inter", "sans-serif"],
        body: ["Inter", "sans-serif"],
        label: ["Inter", "sans-serif"]
      }
    },
  },
  plugins: [formPlugin, containerQueriesPlugin],
}

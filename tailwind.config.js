/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core Palette
        surface: "#131315",
        "surface-dim": "#131315",
        "surface-bright": "#39393b",
        "surface-container-lowest": "#0e0e10",
        "surface-container-low": "#1c1b1d",
        "surface-container": "#201f22",
        "surface-container-high": "#2a2a2c",
        "surface-container-highest": "#353437",
        "on-surface": "#e5e1e4",
        "on-surface-variant": "#bbcabf",
        "inverse-surface": "#e5e1e4",
        "inverse-on-surface": "#313032",
        outline: "#86948a",
        "outline-variant": "#3c4a42",
        "surface-tint": "#4edea3",
        
        primary: "#4edea3",
        "on-primary": "#003824",
        "primary-container": "#10b981",
        "on-primary-container": "#00422b",
        "inverse-primary": "#006c49",
        
        secondary: "#c6c6cf",
        "on-secondary": "#2f3037",
        "secondary-container": "#45464e",
        "on-secondary-container": "#b4b4bd",
        
        tertiary: "#ffb3af",
        "on-tertiary": "#650911",
        "tertiary-container": "#fc7c78",
        "on-tertiary-container": "#711419",
        
        error: "#ffb4ab",
        "on-error": "#690005",
        "error-container": "#93000a",
        "on-error-container": "#ffdad6",
        
        "primary-fixed": "#6ffbbe",
        "primary-fixed-dim": "#4edea3",
        "on-primary-fixed": "#002113",
        "on-primary-fixed-variant": "#005236",
        
        "secondary-fixed": "#e2e1eb",
        "secondary-fixed-dim": "#c6c6cf",
        "on-secondary-fixed": "#1a1b22",
        "on-secondary-fixed-variant": "#45464e",
        
        "tertiary-fixed": "#ffdad7",
        "tertiary-fixed-dim": "#ffb3af",
        "on-tertiary-fixed": "#410005",
        "on-tertiary-fixed-variant": "#842225",
        
        background: "#131315",
        "on-background": "#e5e1e4",
        "surface-variant": "#353437",
        
        // Custom branding highlights
        "cyber-emerald": "#4edea3",
        "obsidian-night": "#131315",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "Space Mono", "monospace"],
      },
      borderRadius: {
        sm: "0.125rem",     // 2px
        DEFAULT: "0.25rem", // 4px
        md: "0.375rem",     // 6px
        lg: "0.5rem",       // 8px
        xl: "0.75rem",      // 12px
      },
      spacing: {
        "base-unit": "4px",
        gutter: "16px",
        "margin-mobile": "20px",
        "margin-desktop": "40px",
        "bento-gap": "12px",
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./src/app/**/*.{js,ts,jsx,tsx}",
      "./src/components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: { // assigning specific colors to design scopes
        extend: {
          colors: {
            // Core palette
            primary: "var(--color-primary)",
            accent: "var(--color-accent)",
            surface: "var(--color-surface)",
            text: "var(--color-text)",

            // Soft palette
            "primary-soft": "var(--color-primary-soft)",
            "accent-soft": "var(--color-accent-soft)",
            "surface-soft": "var(--color-surface-soft)",
            "text-soft": "var(--color-text-soft)",
          },
        },
      },
    plugins: [],
  };
  
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // [EDITÁVEL] Paleta: os valores reais ficam em app/globals.css (variáveis CSS)
      colors: {
        brand: "var(--color-brand)", // Verde escuro #0C3120 (navbar/footer/destaques)
        paper: "var(--color-paper)", // Off-white #FAFAFA (fundos claros / texto sobre escuro)
        action: "var(--color-action)", // Azul #014baa (botões, links, ícones)
      },
      // [EDITÁVEL] Fontes carregadas em app/layout.tsx
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;

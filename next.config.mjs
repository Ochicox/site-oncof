// Configuração para exportar o site como arquivos estáticos (GitHub Pages).
// BASE_PATH é definido automaticamente pelo workflow (/nome-do-repositorio).
// Localmente (npm run dev) fica vazio e o site abre em http://localhost:3000
const basePath = process.env.BASE_PATH || "";

/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "export", // gera a pasta /out com HTML estático
  basePath,
  images: { unoptimized: true }, // GitHub Pages não tem servidor de otimização de imagens
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
export default nextConfig;

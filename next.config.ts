import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;
const exported = !!basePath || process.env.STATIC_EXPORT === "1";

const config: NextConfig = {
  devIndicators: false,
  images: { loader: "custom", loaderFile: "./src/shared/image-loader.ts", deviceSizes: [640, 1080, 1600], imageSizes: [320] },
  // GitHub Pages: site estático. No domínio fica na raiz; no endereço github.io, dentro da pasta do repositório.
  ...(exported ? { output: "export" as const } : {}),
  ...(basePath ? { basePath } : {}),
};

export default config;

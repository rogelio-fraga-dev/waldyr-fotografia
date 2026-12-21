import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH;

const config: NextConfig = {
  devIndicators: false,
  images: { loader: "custom", loaderFile: "./src/content/image-loader.ts", deviceSizes: [640, 1080, 1600], imageSizes: [320] },
  // Prévia no GitHub Pages: site estático dentro da pasta do repositório.
  ...(basePath ? { basePath, output: "export" as const } : {}),
};

export default config;

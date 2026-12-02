/** @type {import('next').NextConfig} */
const basePath = process.env.NODE_ENV === "development" ? "" : "/adhavan-3DSpaceAstral";

const nextConfig = {
  reactStrictMode: true,
  // GitHub Pages serves static files only.
  output: "export",
  trailingSlash: true,
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

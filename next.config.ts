import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  output: "export",
  trailingSlash: true,

  basePath: "/Saraswatam-Ecommerce-and-education",

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
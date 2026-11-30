import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/flex-platform-home.html" },
        { source: "/business", destination: "/flex-business-home.html" },
        { source: "/personal", destination: "/flex-personal-home.html" },
        { source: "/personal/support", destination: "/flex-personal-support.html" },
        { source: "/join", destination: "/flex-join-preview.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

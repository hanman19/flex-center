import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Signup forwarding runs in src/proxy.ts after the prelaunch access check.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/flex-platform-home.html" },
        { source: "/business", destination: "/flex-platform-home.html" },
        { source: "/personal", destination: "/flex-platform-home.html" },
        { source: "/personal/support", destination: "/flex-personal-support.html" },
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

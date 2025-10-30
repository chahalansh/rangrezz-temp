import withPWAInit from "@ducanh2912/next-pwa";
import withBundleAnalyzer from "@next/bundle-analyzer";

/** @type {import('next').NextConfig} */

// Initialize PWA
const withPWA = withPWAInit({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  register: true,
  skipWaiting: true,
  cacheOnFrontEndNav: true,
  aggressiveFrontEndNavCaching: true,
  reloadOnOnline: true,
});

// Initialize Bundle Analyzer
const withAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

// Combine configs
const nextConfig = withAnalyzer(
  withPWA({
    reactStrictMode: true,
    images: {
      domains: ["utfs.io"],
      formats: ["image/avif", "image/webp"],
    },
    experimental: {
      optimizeCss: true,
      optimizePackageImports: ["@mui/material", "@headlessui/react", "lucide-react"],
      serverActions: true,
    },
    async headers() {
      return [
        {
          source: "/:all*(svg|jpg|jpeg|png|webp|gif|ico|js|css|woff2?)",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, immutable",
            },
          ],
        },
      ];
    },
    webpack: (config, { dev, isServer }) => {
      // Smaller bundles
      if (!dev && !isServer) {
        config.optimization.splitChunks = {
          chunks: "all",
          minSize: 20000,
          maxSize: 240000,
        };
      }
      return config;
    },
  })
);

export default nextConfig;

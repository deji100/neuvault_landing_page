import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep local development artifacts separate from production builds/previews.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static-files.saasbrowser.com",
      },
      {
        protocol: "https",
        hostname: "wso2.cachefly.net",
      },
    ],
  },
  // Retired pages point at their nearest home-page section so old links and indexed URLs still land.
  async redirects() {
    return [
      // One host for every page: www is a duplicate of the apex and redirects to it.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.neuvault.app" }],
        destination: "https://neuvault.app/:path*",
        permanent: true,
      },
      { source: "/features", destination: "/#features", permanent: true },
      { source: "/product", destination: "/#features", permanent: true },
      { source: "/product/:feature", destination: "/#features", permanent: true },
      { source: "/press", destination: "/", permanent: true },
      // Use cases replaced on 2026-11-30: each old page points at the closest new one.
      { source: "/use-cases/organize-my-life", destination: "/use-cases/track-expiry-dates", permanent: true },
      { source: "/use-cases/manage-work", destination: "/use-cases/meeting-notes", permanent: true },
      { source: "/use-cases/develop-ideas", destination: "/use-cases", permanent: true },
      { source: "/use-cases/build-projects", destination: "/use-cases", permanent: true },
      { source: "/use-cases/keep-learning", destination: "/use-cases", permanent: true },
    ];
  },
};

export default nextConfig;

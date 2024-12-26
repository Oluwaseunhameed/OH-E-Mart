import path from "path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "utfs.io",
        port: "",
        pathname: "/f/**",
      },
    ],
    minimumCacheTTL: 60, // Cache for 60 seconds
  },
  sassOptions: {
    includePaths: [path.join(process.cwd(), "styles")],
  },
  webpack(config, { isServer }) {
    return config; // Return default config without custom CSS handling
  },
};

export default nextConfig;


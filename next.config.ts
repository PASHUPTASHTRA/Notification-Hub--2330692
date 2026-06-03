import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  allowedDevOrigins: ['10.3.3.207', 'localhost', '127.0.0.1'],
};

export default nextConfig;
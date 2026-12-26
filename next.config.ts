import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keystatic abre el panel en 127.0.0.1, que Next.js bloquea por defecto en desarrollo.
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;

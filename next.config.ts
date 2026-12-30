import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;

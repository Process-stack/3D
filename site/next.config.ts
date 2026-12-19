import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  // Tunnel hosts must be listed or `next dev` blocks its own client scripts on them and React never hydrates
  // (this is the root cause of the "dead page" seen through ngrok). Public demos should use `next build && next start`.
  allowedDevOrigins: ["127.0.0.1", "localhost", "*.ngrok-free.dev", "*.ngrok-free.app", "*.ngrok.app", "*.ngrok.io"],
};

export default nextConfig;

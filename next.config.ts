import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Schulen and Vereine are off the site until there is an offer for them
  // (Entscheid Diego, 22. Dezember 2026). Temporary, so they can come back.
  redirects: async () => [
    { source: "/schulen", destination: "/", permanent: false },
    { source: "/vereine", destination: "/", permanent: false },
  ],
};

export default nextConfig;

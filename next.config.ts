import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Lets Next.js understand Tailwind classes in our CSS files.
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

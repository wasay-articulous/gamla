import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Room for a product photo of up to 4 MB in the admin form.
    serverActions: { bodySizeLimit: "4.4mb" },
  },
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

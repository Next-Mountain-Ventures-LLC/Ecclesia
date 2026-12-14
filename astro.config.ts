// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || "https://ecclesiatulsa.com",
  integrations: [react()],
  // The separate gathering and leader pages were retired; send old links to the homepage gatherings.
  redirects: {
    "/gatherings": "/#gatherings",
    "/midtown": "/#gatherings",
    "/southwest": "/#gatherings",
    "/youth": "/#gatherings",
    "/leaders/james-sarah-johnson": "/#gatherings",
    "/leaders/michael-lisa-rodriguez": "/#gatherings",
    "/leaders/marcus-wilson": "/#gatherings",
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Optimize bundle size
      minify: "esbuild",
      // Enable compression
      chunkSizeWarningLimit: 1000,
    },
  },
  // Image optimization settings
  image: {
    // Use Sharp for image optimization (already in dependencies)
    service: {
      entrypoint: "astro/assets/services/sharp",
    },
  },
  // Optimize for static hosting
  output: "static",
});

/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Relative paths so the built site works on GitHub Pages or any static host.
  base: "./",
  test: { include: ["src/**/*.test.ts"] },
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    // Forward /api calls to Spring Boot, so no CORS issues in dev
    proxy: { "/api": "http://localhost:8080" },
  },
});

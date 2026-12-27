import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api/marketplace-stats": {
        target: "https://ppsssj.vercel.app",
        changeOrigin: true,
      },
    },
  },
});


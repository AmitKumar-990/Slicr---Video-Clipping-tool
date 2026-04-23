import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react({
      fastRefresh: false, // ✅ disable problematic HMR
    }),
  ],
  server: {
    hmr: {
      overlay: false, // already added
    },
  },
});
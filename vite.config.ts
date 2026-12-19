import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Dedicated fixed port so the site always opens at the same address,
    // even when the TodoApp dev server is running on 5173.
    port: 5175,
    strictPort: true,
    open: true,
  },
});

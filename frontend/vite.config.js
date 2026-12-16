import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite runs the React app in the browser during development.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 }
});

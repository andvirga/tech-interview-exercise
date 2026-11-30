import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Codespaces forwards ports into the container, so bind all interfaces.
    host: true,
    port: 5173,
    // Must match forwardPorts in .devcontainer/devcontainer.json.
    strictPort: true,
    // Vite >= 6.0.9 rejects unknown Host headers; previews are served from <codespace>-5173.app.github.dev.
    allowedHosts: [".app.github.dev"],
  },
});

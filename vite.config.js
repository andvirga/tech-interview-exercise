import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // CodeSandbox Devboxes proxy the preview from outside the VM, so bind all interfaces.
    host: true,
    port: 5173,
    // Must match the port in .codesandbox/tasks.json.
    strictPort: true,
    // Vite >= 6.0.9 rejects unknown Host headers; previews are served from <id>-5173.csb.app.
    allowedHosts: [".csb.app"],
  },
});

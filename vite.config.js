import react from "@vitejs/plugin-react";
import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";
import gemini from "./api/gemini.js";

const geminiApi = {
  name: "gemini-api",
  configureServer({ config, middlewares }) {
    Object.assign(process.env, loadEnv(config.mode, config.envDir, "GEMINI_"));

    middlewares.use("/api/gemini", (req, res) => {
      const { searchParams } = new URL(req.url, "http://localhost");
      req.query = Object.fromEntries(searchParams);
      res.status = (code) => {
        res.statusCode = code;
        return res;
      };
      res.json = (body) => {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(body));
      };
      return gemini(req, res);
    });
  },
};

export default defineConfig({
  plugins: [react(), geminiApi],
  server: { port: 3000 },
  test: { environment: "happy-dom" },
});


import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import imcHandler from "./api/imc.js";

function apiImcPlugin() {
  return {
    name: "api-imc-local",

    configureServer(server) {
      server.middlewares.use("/api/imc", async (req, res) => {
        // Adapta a resposta nativa do Node ao formato da Vercel.
        res.status = (code) => {
          res.statusCode = code;
          return res;
        };

        res.json = (data) => {
          res.end(JSON.stringify(data));
        };

        try {
          await imcHandler(req, res);
        } catch (error) {
          console.error("Erro na API de IMC:", error);

          if (!res.writableEnded) {
            res.statusCode = 500;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({
              erro: "Erro interno do servidor."
            }));
          }
        }
      });
    }
  };
}

export default defineConfig({
  plugins: [
    react(),
    apiImcPlugin()
  ]
});

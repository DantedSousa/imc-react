
import { processarIMC } from "../src/handle-imc.js";

export default async function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({
      erro: "Método não permitido. Utilize POST."
    });
  }

  try {
    let body;

    if (req.body !== undefined) {
      body = Buffer.isBuffer(req.body)
        ? req.body.toString("utf8")
        : typeof req.body === "string"
          ? req.body
          : JSON.stringify(req.body);
    } else {
      const chunks = [];
      let tamanho = 0;

      for await (const chunk of req) {
        tamanho += Buffer.byteLength(chunk);

        if (tamanho > 10000) {
          return res.status(413).json({
            erro: "Corpo da requisição muito grande."
          });
        }

        chunks.push(chunk);
      }

      body = Buffer.concat(chunks).toString("utf8");
    }

    if (Buffer.byteLength(body) > 10000) {
      return res.status(413).json({
        erro: "Corpo da requisição muito grande."
      });
    }

    let dados;

    try {
      dados = JSON.parse(body);
    } catch {
      return res.status(400).json({
        erro: "JSON inválido."
      });
    }

    const resultado = processarIMC(dados);

    return res.status(resultado.status).json(resultado.corpo);
  } catch {
    return res.status(500).json({
      erro: "Erro interno do servidor."
    });
  }
}

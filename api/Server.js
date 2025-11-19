import express from "express";
import fs from "fs";
import cors from "cors";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(express.json());
app.use(cors());

const caminhoJson = path.join(__dirname, "Presos.json");
const caminhoEdicao = path.join(__dirname, "idPresoEdicao.json")

app.get("/presos", (req, res) => {
  try {
    const presos = JSON.parse(fs.readFileSync(caminhoJson, "utf-8"));
    res.json(presos);
  } catch (err) {
    res.status(500).json({ error: "Erro ao ler arquivo JSON." });
  }
});

app.post("/presos/edicao", (req, res) => {
    const preso = req.body;
    fs.writeFileSync(caminhoEdicao, JSON.stringify(preso));
    console.log("Preso enviado para edição");
    res.json({ success: true });
});

app.post("/presos/novo", (req, res) => {
    try {
      const presos = JSON.parse(fs.readFileSync(caminhoJson, "utf-8"));
      const novoPreso = { ...req.body, id: Date.now() };
      presos.push(novoPreso);
      fs.writeFileSync(caminhoJson, JSON.stringify(presos, null, 2));
      res.status(201).json(novoPreso);
    } catch (err) {
      console.error("Erro ao salvar preso:", err);
      res.status(500).json({ error: "Erro ao salvar preso." });
    }
});

app.delete("/presos/:id", (req, res) => {
  try {
    const presos = JSON.parse(fs.readFileSync(caminhoJson, "utf-8"));
    const id = parseInt(req.params.id);

    const index = presos.findIndex(p => p.id === id);

    if (index === -1) {
      return res.status(404).json({ error: "Preso não encontrado" });
    }

    presos.splice(index, 1); // remove o preso do array
    fs.writeFileSync(caminhoJson, JSON.stringify(presos, null, 2));

    res.json({ success: true, message: "Preso deletado com sucesso" });
  } catch (err) {
    console.error("Erro ao deletar preso:", err);
    res.status(500).json({ error: "Erro interno ao deletar preso" });
  }
});

app.put("/EdicaoPresos", (req, res) => {
  const preso = req.body;
  const presos = JSON.parse(fs.readFileSync(caminhoJson, "utf-8"));
  const index = presos.findIndex(p => p.id === preso.id);
  if (index === -1) {
    return res.status(404).json({ error: "Preso não encontrado" });
  }
  presos[index] = preso;
  fs.writeFileSync(caminhoJson, JSON.stringify(presos, null, 2));
  res.json({ message: "Preso atualizado com sucesso!", preso: preso });

})

app.get("/EdicaoPresos", (req, res) => {
    try{
      const preso = JSON.parse(fs.readFileSync(caminhoEdicao, "utf-8"));
      res.json(preso)
    }catch(err){
      console.log("preso nao encontrado:", err)
      res.status(500).json({ error: "Erro interno ao editar preso" });
    }
  })

app.listen(3001, () => console.log("Servidor rodando em http://localhost:3001"));
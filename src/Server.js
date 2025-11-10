import express from "express"
import fs from "fs"
import cors from "cors"
import path from "path"

const app = express();
app.use(express.json());
app.use(cors());

const caminhoJson = path.join(process.cwd(), 'Presos.json');

app.get ('/presos', (req, res) => {  
  const presos = JSON.parse(fs.readFileSync(caminhoJson, 'utf-8'));
  res.json(presos);
});

app.post ('/presos', (req, res) => {
  const presos = JSON.parse(fs.readFileSync(caminhoJson, 'utf-8'));
  presos.push(req.body)
  fs.writeFileSync(caminhoJson, JSON.stringify(presos, null, 2));
  res.json({ success: true });
});

app.listen(3001, () => console.log("Servidor rodando na porta 3001"));
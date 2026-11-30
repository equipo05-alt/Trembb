import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.DEFAULT_APP_PORT) || 3000;
const HOST = '0.0.0.0';

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'code.html'));
});

app.use(express.static(__dirname));

app.use((_req, res) => {
  res.sendFile(path.join(__dirname, 'code.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Trem server listening on http://${HOST}:${PORT}`);
});

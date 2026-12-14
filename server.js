import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const LOCAL_MEDIA_MAP = {
  'atico-joan-guell.jpg': 'salon.jpg',
  'piso-travesera.jpg': 'dormitorio-1.jpg',
  'plaza-joan-guell.jpg': 'torre.jpg',
  'plaza-travesera.jpg': 'entrada.jpg',
  'build-thumb.jpg': 'estructura.jpg',
  'vender.jpg': 'dormitorio-2.jpg',
  'alquilar.jpg': 'dormitorio-3.jpg',
  'contactanos.jpg': 'entrada.jpg'
};

const VIDEO_MAP = {
  'torre-loop.mp4': 'VID-02.mp4',
  'salon.mp4': 'VID-05a.mp4',
  'dormitorio-1.mp4': 'VID-05b.mp4',
  'dormitorio-2.mp4': 'VID-05c.mp4',
  'dormitorio-3.mp4': 'VID-05c.mp4'
};

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html.html'));
});

app.get('/index.html', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html.html'));
});

app.get('/Latevainmobiliaria/:file', (req, res, next) => {
  const safeName = path.basename(req.params.file);
  const mapped = LOCAL_MEDIA_MAP[safeName] || safeName;
  const candidate = path.join(__dirname, mapped);
  if (fs.existsSync(candidate)) {
    return res.sendFile(candidate);
  }
  return next();
});

app.get('/assets/img/:file', (req, res, next) => {
  const safeName = path.basename(req.params.file);
  const candidate = path.join(__dirname, safeName);
  if (fs.existsSync(candidate)) {
    return res.sendFile(candidate);
  }
  return next();
});

app.get('/assets/video/:file', (req, res, next) => {
  const safeName = path.basename(req.params.file);
  const mapped = VIDEO_MAP[safeName] || safeName;
  const candidate = path.join(__dirname, mapped);
  if (fs.existsSync(candidate)) {
    return res.sendFile(candidate);
  }
  return next();
});

app.use(express.static(__dirname, { index: false }));

app.use(['/Latevainmobiliaria', '/assets', '/datos'], (_req, res) => {
  res.status(404).end();
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});

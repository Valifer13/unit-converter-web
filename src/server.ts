import express from "express";
import path, { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
})

app.get('/length', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'length.html'));
})

app.get('/weight', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'weight.html'));
})

app.get('/temperature', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'temperature.html'));
})

app.listen(PORT, () => {
    console.log(`> 🚀 Server running at http://localhost:3000`)
});
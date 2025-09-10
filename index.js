const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

let mensagens = [];

// Receber mensagem
app.post('/mensagem', (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Mensagem vazia' });
  mensagens.push({ text });

  console.log('Mensagem recebida:', text);
  res.status(201).json({ success: true, text: text});
});

// Listar mensagens
app.get('/mensagens', (req, res) => {
  res.json(mensagens);
});

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});

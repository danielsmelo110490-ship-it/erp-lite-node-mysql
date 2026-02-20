const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'frontend')));

// conexão com o banco
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '1104', // sua senha do MySQL (se tiver)
  database: 'erp_lite'
});

db.connect(err => {
  if (err) throw err;
  console.log('Conectado ao MySQL!');
});

// rota teste
//app.get('/', (req, res) => {
//res.send('API do ERP funcionando 🚀');
//);

// listar clientes
app.get('/clientes', (req, res) => {
  db.query('SELECT * FROM clientes', (err, results) => {
    if (err) return res.json(err);
    res.json(results);
  });
});

// cadastrar cliente
app.post('/clientes', (req, res) => {
  const { nome, empresa, email, telefone } = req.body;
  const sql = 'INSERT INTO clientes (nome, empresa, email, telefone) VALUES (?, ?, ?, ?)';
  db.query(sql, [nome, empresa, email, telefone], (err, result) => {
    if (err) return res.json(err);
    res.json({ message: 'Cliente cadastrado!' });
  });
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
const express = require('express');
const path = require('path');
const db = require('./database');
const app = express();
const PORT = 3000;
app.use(express.json());
app.use(express.static(__dirname));
app.get('/api/menu', (req, res) => {
  db.all("SELECT * FROM menu", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});
app.get('/api/cart', (req, res) => {
  db.all("SELECT * FROM cart", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});
app.post('/api/cart', (req, res) => {
  const { item_id, name, price } = req.body;
  db.get("SELECT * FROM cart WHERE item_id = ?", [item_id], (err, row) => {
    if (row) {
      db.run("UPDATE cart SET qty = qty + 1 WHERE item_id = ?", [item_id]);
    } else {
      db.run("INSERT INTO cart (item_id, name, price, qty) VALUES (?, ?, ?, 1)", [item_id, name, price]);
    }
    res.json({ success: true });
  });
});
app.delete('/api/cart', (req, res) => {
  db.run("DELETE FROM cart", [], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  db.get("SELECT * FROM users WHERE email = ? AND password = ?", [email, password], (err, row) => {
    if (err) return res.status(500).json({ success: false, message: err.message });
    
    if (row) {
      res.json({ success: true, message: 'Вход выполнен' });
    } else {
      res.json({ success: false, message: 'Неверная почта или пароль' });
    }
  });
});
app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(cors());

const db = new sqlite3.Database('./products.db');

db.serialize(() => {
  db.run("CREATE TABLE IF NOT EXISTS product (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, price REAL)");
  db.get("SELECT COUNT(*) as count FROM product", (err, row) => {
    if (row && row.count === 0) {
      db.run("INSERT INTO product (name, price) VALUES ('Laptop Dell', 1500), ('Chuot Logitech', 35)");
    }
  });
});

app.get('/api/products', (req, res) => {
  db.all("SELECT * FROM product", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.listen(3001, '0.0.0.0', () => console.log('Service 2 running on port 3001'));

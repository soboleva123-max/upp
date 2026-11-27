
const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./coffee.db', (err) => {
  if (err) {
    console.error('Ошибка подключения к базе:', err.message);
  } else {
    console.log('Подключено к SQLite базе данных.');
    
  
    db.run(`CREATE TABLE IF NOT EXISTS menu (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price INTEGER NOT NULL,
      image TEXT
    )`);

db.get("SELECT COUNT(*) as count FROM menu", [], (err, row) => {
  if (row.count === 0) {
    const stmt = db.prepare("INSERT INTO menu (name, price, image) VALUES (?, ?, ?)");
    stmt.run("Капучино", 300, "images/capuchino.jpg");
    stmt.run("Круассан", 100, "images/7eaa4e4dfb463283d96bfb0ba6a60ff1.jpg");
    stmt.run("Чизкейк с ежевикой", 800, "images/50829626d581038ce3dff746b1888815.jpg");
    stmt.finalize();
    console.log("Меню заполнено начальными данными.");
  }
});
    db.run(`CREATE TABLE IF NOT EXISTS cart (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      item_id INTEGER,
      name TEXT,
      price INTEGER,
      qty INTEGER,
      FOREIGN KEY(item_id) REFERENCES menu(id)
    )`);
  }
});

module.exports = db;
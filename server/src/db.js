const sqlite3 = require('sqlite3');
const path = require('path');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '..', 'db', 'database.db');

const db = new sqlite3.Database(DB_PATH);

function ensureDb() {
  return new Promise((resolve, reject) => {
    db.all('SELECT name FROM sqlite_master WHERE type="table" AND name="songs"', (err, rows) => {
      if (err) return reject(err);
      if (rows && rows.length) return resolve();

      db.run(
        'CREATE TABLE IF NOT EXISTS songs (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, artist TEXT, file_path TEXT)',
        (createErr) => {
          if (createErr) return reject(createErr);
          return resolve();
        }
      );
    });
  });
}

module.exports = { db, ensureDb };

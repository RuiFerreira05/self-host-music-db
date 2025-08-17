const { db } = require('../db');

async function getAll(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      return resolve(rows);
    });
  });
}

async function getOne(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) return reject(err);
      return resolve(row);
    });
  });
}

async function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function runCb(err) {
      if (err) return reject(err);
      return resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

async function listSongs() {
  return getAll('SELECT * FROM songs');
}

async function searchSongs({ artist, title }) {
  if (artist) return getAll('SELECT * FROM songs WHERE artist LIKE ?', [`%${artist}%`]);
  if (title) return getAll('SELECT * FROM songs WHERE title LIKE ?', [`%${title}%`]);
  return listSongs();
}

async function getSongById(id) {
  return getOne('SELECT * FROM songs WHERE id = ?', [id]);
}

async function addSong({ title, artist, file_path }) {
  const { lastID } = await run('INSERT INTO songs (title, artist, file_path) VALUES (?, ?, ?)', [title, artist, file_path]);
  return { id: lastID, title, artist, file_path };
}

module.exports = { listSongs, searchSongs, getSongById, addSong };

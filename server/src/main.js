require('dotenv').config({ quiet: true });
const express = require('express');
const app = express();
const multer = require('multer');
const upload = multer({ dest: './db/' });
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite = require('sqlite3');
const path = require('path');

const db_file = "./db/database.db";
const db = new sqlite.Database(db_file);

db.all("SELECT * FROM songs", (err, rows) => {
    if (!rows) {
        db.run("CREATE TABLE songs (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, artist TEXT, file_path TEXT)", (err) => {
            if (err) {
                console.error("Error creating table:", err);
            }
        });
    }
});

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/songs/:id', (req, res) => {
    const songId = req.params.id;
    db.get("SELECT * FROM songs WHERE id = ?", [songId], (err, row) => {
        if (err) {
            console.error("Error fetching song:", err);
            res.status(500).send("Internal Server Error");
        } else if (row) {
            res.sendFile(path.join(__dirname, "..", row.file_path), { headers: { 'Content-Disposition': `attachment; filename="${row.title}.mp3"` } }, (err) => {
                if (err) {
                    console.error("Error sending file:", err);
                    res.status(500).send("Internal Server Error");
                }
            });
        } else {
            res.status(404).send("Song not found");
        }
    });
});

app.get('/songs', (req, res) => {
    if (req.query.artist) {
        db.all("SELECT * FROM songs WHERE artist LIKE ?", [`%${req.query.artist}%`], (err, rows) => {
            if (err) {
                console.error("Error fetching songs:", err);
                res.status(500).send("Internal Server Error");
            } else if (rows.length > 0) {
                res.json(rows);
            } else {
                res.status(404).send("Songs not found");
            }
        });
    } else if (req.query.title) {
        db.all("SELECT * FROM songs WHERE title LIKE ?", [`%${req.query.title}%`], (err, rows) => {
            if (err) {
                console.error("Error fetching songs:", err);
                res.status(500).send("Internal Server Error");
            } else if (rows.length > 0) {
                res.json(rows);
            } else {
                res.status(404).send("Songs not found");
            }
        });
    } else {
        db.all("SELECT * FROM songs", (err, rows) => {
            if (err) {
                console.error("Error fetching songs:", err);
                res.status(500).send("Internal Server Error");
            } else {
                res.json(rows);
            }
        });
    }
});

app.get('/add-song', (req, res) => {
    res.sendFile(__dirname + '/add-song.html');
});

app.post('/add-song', upload.single('file'), (req, res) => {
    const { title, artist } = req.body;
    const file_path = req.file.path;

    db.run("INSERT INTO songs (title, artist, file_path) VALUES (?, ?, ?)", [title, artist, file_path], function (err) {
        if (err) {
            console.error("Error adding song:", err);
            res.status(500).send("Internal Server Error");
        } else {
            res.status(201).json({ id: this.lastID, title, artist, file_path });
        }
    });
});

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
const express = require('express');
const multer = require('multer');
const path = require('path');
const { listSongs, getSongById, searchSongs, addSong } = require('../services/songs');
const { ensureDirSync } = require('../utils/fs');

const uploadDir = path.join(__dirname, '..', '..', 'db');
ensureDirSync(uploadDir);
const upload = multer({ dest: uploadDir });
const router = express.Router();

// GET /api/songs
router.get('/', async (req, res, next) => {
  try {
    const { artist, title } = req.query;
    if (artist || title) {
      const rows = await searchSongs({ artist, title });
      if (!rows.length) return res.status(404).send('Songs not found');
      return res.json(rows);
    }
    const rows = await listSongs();
    return res.json(rows);
  } catch (err) {
    return next(err);
  }
});

// GET /api/songs/:id (streams the file with content-disposition)
router.get('/:id', async (req, res, next) => {
  try {
    const song = await getSongById(req.params.id);
    if (!song) return res.status(404).send('Song not found');

    const filePath = path.join(__dirname, '..', '..', song.file_path);
    return res.sendFile(filePath, {
      headers: { 'Content-Disposition': `attachment; filename="${song.title}.mp3"` },
    });
  } catch (err) {
    return next(err);
  }
});

// POST /api/songs (multipart form upload)
router.post('/', upload.single('file'), async (req, res, next) => {
  try {
    const { title, artist } = req.body;
    if (!req.file) return res.status(400).send('File is required');

    const created = await addSong({ title, artist, file_path: req.file.path });
    return res.status(201).json(created);
  } catch (err) {
    return next(err);
  }
});

module.exports = router;

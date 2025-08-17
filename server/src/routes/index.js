const express = require('express');
const songsRouter = require('./songs');

const router = express.Router();

router.use('/songs', songsRouter);

module.exports = router;

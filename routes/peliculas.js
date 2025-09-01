// routes/peliculas.js
const express = require('express');
const router = express.Router();
const { getAllPeliculas, getPeliculaById } = require('../controllers/peliculasController');

router.get('/', getAllPeliculas);
router.get('/:id', getPeliculaById);

module.exports = router;

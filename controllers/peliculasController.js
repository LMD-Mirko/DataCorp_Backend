// controllers/peliculasController.js
// Lógica para películas: listar todas y obtener por id

const Pelicula = require('../models/Pelicula');
const mongoose = require('mongoose');

async function getAllPeliculas(req, res, next) {
  try {
    const peliculas = await Pelicula.find().lean();
    res.json({ success: true, data: peliculas, count: peliculas.length });
  } catch (err) {
    next(err);
  }
}

async function getPeliculaById(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ success: false, message: 'ID no válido' });
    const peli = await Pelicula.findById(id).lean();
    if (!peli) return res.status(404).json({ success: false, message: 'Película no encontrada' });
    res.json({ success: true, data: peli });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllPeliculas, getPeliculaById };

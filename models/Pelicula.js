// models/Pelicula.js
// Esquema Mongoose para el modelo "Pelicula"

const mongoose = require('mongoose');

const PeliculaSchema = new mongoose.Schema({
  titulo: { type: String, required: true, trim: true },
  año: { type: Number },
  genero: { type: String, trim: true },
  rating: { type: Number, min: 0, max: 10 },
  vistas: { type: Number, default: 0, min: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Pelicula', PeliculaSchema);

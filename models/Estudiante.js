// models/Estudiante.js
// Esquema Mongoose para el modelo "Estudiante"

const mongoose = require('mongoose');

const EstudianteSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  edad: { type: Number, min: 0 },
  grado: { type: String, trim: true },
  matricula: { type: String, trim: true },
  promedio: { type: Number, min: 0, max: 5 }
}, { timestamps: true });

module.exports = mongoose.model('Estudiante', EstudianteSchema);

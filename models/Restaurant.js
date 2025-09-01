// models/Restaurant.js
// Esquema Mongoose para el modelo "Restaurant"

const mongoose = require('mongoose');

const RestaurantSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  direccion: { type: String, trim: true },
  ciudad: { type: String, trim: true },
  telefono: { type: String, trim: true },
  tipo_cocina: { type: String, trim: true },
  rating: { type: Number, min: 0, max: 5, default: 0 },
  abierto: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Restaurant', RestaurantSchema);

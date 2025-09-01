// models/Banco.js
// Esquema Mongoose para el modelo "Banco"

const mongoose = require('mongoose');

const BancoSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  sucursales: { type: Number, default: 1, min: 0 },
  ciudad_principal: { type: String, trim: true },
  telefono: { type: String, trim: true },
  activo: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Banco', BancoSchema);

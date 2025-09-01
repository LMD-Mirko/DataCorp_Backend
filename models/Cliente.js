// models/Cliente.js
// Esquema Mongoose para el modelo "Cliente"

const mongoose = require('mongoose');

const ClienteSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    trim: true
  },
  edad: {
    type: Number,
    required: false,
    min: 0
  },
  compras: {
    type: Number,
    required: false,
    min: 0,
    default: 0
  }
}, {
  timestamps: true // createdAt, updatedAt
});

module.exports = mongoose.model('Cliente', ClienteSchema);

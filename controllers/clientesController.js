// controllers/clientesController.js
// Lógica de negocio para clientes: obtiene todos los clientes y un cliente por id

const Cliente = require('../models/Cliente');
const mongoose = require('mongoose');

/**
 * Devuelve todos los clientes.
 * Respuesta JSON estructurada: { success: boolean, data: [...], count: number }
 */
async function getAllClientes(req, res, next) {
  try {
    const clientes = await Cliente.find().lean();
    res.json({ success: true, data: clientes, count: clientes.length });
  } catch (error) {
    // Pasar al middleware de error
    next(error);
  }
}

/**
 * Devuelve un cliente por su id.
 * Si el id no es válido, responde 400.
 * Si no existe, responde 404.
 */
async function getClienteById(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'ID de cliente no válido' });
    }

    const cliente = await Cliente.findById(id).lean();
    if (!cliente) {
      return res.status(404).json({ success: false, message: 'Cliente no encontrado' });
    }

    res.json({ success: true, data: cliente });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllClientes,
  getClienteById
};

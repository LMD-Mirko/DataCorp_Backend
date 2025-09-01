// routes/clientes.js
// Define rutas para el recurso "clientes"

const express = require('express');
const router = express.Router();
const { getAllClientes, getClienteById } = require('../controllers/clientesController');

// GET /api/clientes - devuelve todos los clientes
router.get('/', getAllClientes);

// GET /api/clientes/:id - devuelve cliente por id
router.get('/:id', getClienteById);

module.exports = router;

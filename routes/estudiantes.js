const express = require('express');
const router = express.Router();
const { getAllEstudiantes, getEstudianteById } = require('../controllers/estudiantesController');

router.get('/', getAllEstudiantes);
router.get('/:id', getEstudianteById);

module.exports = router;

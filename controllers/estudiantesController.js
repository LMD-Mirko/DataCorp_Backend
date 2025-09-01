const Estudiante = require('../models/Estudiante');
const mongoose = require('mongoose');

async function getAllEstudiantes(req, res, next) {
  try {
    const data = await Estudiante.find().lean();
    res.json({ success: true, data, count: data.length });
  } catch (err) {
    next(err);
  }
}

async function getEstudianteById(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ success: false, message: 'ID no válido' });
    const e = await Estudiante.findById(id).lean();
    if (!e) return res.status(404).json({ success: false, message: 'Estudiante no encontrado' });
    res.json({ success: true, data: e });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllEstudiantes, getEstudianteById };

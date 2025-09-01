const Banco = require('../models/Banco');
const mongoose = require('mongoose');

async function getAllBancos(req, res, next) {
  try {
    const data = await Banco.find().lean();
    res.json({ success: true, data, count: data.length });
  } catch (err) {
    next(err);
  }
}

async function getBancoById(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ success: false, message: 'ID no válido' });
    const b = await Banco.findById(id).lean();
    if (!b) return res.status(404).json({ success: false, message: 'Banco no encontrado' });
    res.json({ success: true, data: b });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllBancos, getBancoById };

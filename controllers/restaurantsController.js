// controllers/restaurantsController.js
// Lógica de negocio para restaurants: listar todos y obtener por id

const Restaurant = require('../models/Restaurant');
const mongoose = require('mongoose');

async function getAllRestaurants(req, res, next) {
  try {
    const restaurants = await Restaurant.find().lean();
    res.json({ success: true, data: restaurants, count: restaurants.length });
  } catch (err) {
    next(err);
  }
}

async function getRestaurantById(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ success: false, message: 'ID no válido' });
    const r = await Restaurant.findById(id).lean();
    if (!r) return res.status(404).json({ success: false, message: 'Restaurant no encontrado' });
    res.json({ success: true, data: r });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllRestaurants, getRestaurantById };

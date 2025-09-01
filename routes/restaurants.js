const express = require('express');
const router = express.Router();
const { getAllRestaurants, getRestaurantById } = require('../controllers/restaurantsController');

// GET /api/restaurants - devuelve todos los restaurants
router.get('/', getAllRestaurants);

// GET /api/restaurants/:id - devuelve restaurant por id
router.get('/:id', getRestaurantById);

module.exports = router;

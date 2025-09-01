const express = require('express');
const router = express.Router();
const { getAllBancos, getBancoById } = require('../controllers/bancosController');

router.get('/', getAllBancos);
router.get('/:id', getBancoById);

module.exports = router;

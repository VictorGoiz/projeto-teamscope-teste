const express = require('express');
const router = express.Router();
const detalhesRelatorioController = require('../contollers/detalhesRelatorio-controller');


router.get('/:id', detalhesRelatorioController.detalhesRelatorio);

module.exports = router;
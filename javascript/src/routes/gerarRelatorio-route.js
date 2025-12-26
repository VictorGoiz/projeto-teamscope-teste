const express = require('express');
const router = express.Router();
const gerarRelatorioController = require('../contollers/gerarRelatorio-controller');

router.post('/:id', gerarRelatorioController.gerarRelatorio);

module.exports = router;

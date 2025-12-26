const express = require('express');
const router = express.Router();
const atualizarMetricasFuncionarioController = require('../contollers/atualizarMetricasFuncionario-controller');


router.put('/:id', atualizarMetricasFuncionarioController.atualizarMetricasFuncionario);

module.exports = router;

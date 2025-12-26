const express = require('express');
const router = express.Router();
const metricasFuncionarioController = require('../contollers/metricasFuncionario-controller');


router.get('/:id', metricasFuncionarioController.metricasFuncionario);

module.exports = router;
const express = require('express');
const router = express.Router();
const metricasFuncionarioNotasController = require('../contollers/metricasFuncionarioNotas-controller');


router.get('/:id', metricasFuncionarioNotasController.metricasFuncionarioNotas);

module.exports = router;



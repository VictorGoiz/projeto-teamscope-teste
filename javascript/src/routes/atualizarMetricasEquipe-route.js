const express = require('express');
const router = express.Router();
const atualizarMetricasEquipeController = require('../contollers/atualizarMetricasEquipe-controllers');

router.put('/:idEquipe', atualizarMetricasEquipeController.atualizarMetricasEquipe);

module.exports = router;
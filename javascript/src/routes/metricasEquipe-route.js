const express = require('express');
const router = express.Router();
const metricasEquipeController = require('../contollers/metricasEquipe-controller');


router.get('/:idEquipe', metricasEquipeController.metricasEquipe);

module.exports = router;
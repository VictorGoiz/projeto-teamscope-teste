const express = require('express');
const router = express.Router();
const top5EquipeController = require('../contollers/top5Equipe-controller')

router.get('/:idEquipe', top5EquipeController.top5Equipe)

module.exports = router;


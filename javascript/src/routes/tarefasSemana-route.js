const express = require('express');
const router = express.Router();
const tarefasSemanaController = require('../contollers/tarefasSemana-controller');


router.get('/:idEquipe', tarefasSemanaController.tarefasSemana);

module.exports = router;

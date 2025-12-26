const express = require('express');
const router = express.Router();
const listarFuncionariosController = require('../contollers/listarFuncionarios-controller');


router.get('/:idEquipe', listarFuncionariosController.listarFuncionarios);

module.exports = router;
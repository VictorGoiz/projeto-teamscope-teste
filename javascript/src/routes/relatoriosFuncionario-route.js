const express = require('express');
const router = express.Router();
const relatoriosFuncionarioController = require('../contollers/relatoriosFuncionario-controller')


// rota para a busca com relatorios
router.get('/:id', relatoriosFuncionarioController.relatoriosFuncionario)

module.exports = router;

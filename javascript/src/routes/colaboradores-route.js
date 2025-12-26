const express = require('express');
const router = express.Router();
const colaboradoresController = require('../contollers/colaboradores-controller');

// buscar informaçoes do colaborador par gerenciar
router.get('/', colaboradoresController.colaboradores);

module.exports = router;

const express = require('express');
const router = express.Router();
const salvarAvaliacaoController = require('../contollers/salvarAvaliacao-controller');


router.post('/:id', salvarAvaliacaoController.salvarAvaliacao);

module.exports = router;
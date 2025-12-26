const express = require('express');
const router = express.Router();
const dadosColaboradorController = require('../contollers/dadosColaborador-controller');


router.get('/:id', dadosColaboradorController.dadosColaborador);

module.exports = router;

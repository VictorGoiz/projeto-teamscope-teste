const express = require('express');
const router = express.Router();
const alterarCargoController = require('../contollers/alterarCargo-controller');


router.put('/:id', alterarCargoController.alterarCargo);

module.exports = router;

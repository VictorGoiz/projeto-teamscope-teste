const express = require('express');
const router = express.Router();
const adcFunController = require('../contollers/adcFun-controller');


router.post('/:idEquipe', adcFunController.adcFun);


module.exports = router;
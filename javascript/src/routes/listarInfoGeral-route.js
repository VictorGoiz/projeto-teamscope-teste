const express = require('express');
const router = express.Router();
const listarInfoGeralController = require('../contollers/listarInfoGeral-controller')


router.get('/', listarInfoGeralController.listarInfoGeral)

module.exports = router;
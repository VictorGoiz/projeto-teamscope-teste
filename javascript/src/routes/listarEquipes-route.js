const express = require('express');
const router = express.Router();
const listarEquipesController = require('../contollers/listarEquipes-controller')


router.get('/', listarEquipesController.listarEquipes);

module.exports = router;


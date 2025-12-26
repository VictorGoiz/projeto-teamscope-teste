const express = require('express');
const router = express.Router();
const listarEquipesRankController = require('../contollers/listarEquipesRank-controller')


router.get('/', listarEquipesRankController.listarEquipeRank)

module.exports = router;

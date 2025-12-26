const express = require('express');
const router = express.Router();
const deletarEquipeController = require('../contollers/deletarEquipe-controller');


router.delete('/:idEquipe', deletarEquipeController.deletarEquipe);

module.exports = router;

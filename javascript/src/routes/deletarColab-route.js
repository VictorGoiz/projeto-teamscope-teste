const express = require('express');
const router = express.Router();
const deletarColabCollaborador = require('../contollers/deletarColab-controller');

router.delete('/:id', deletarColabCollaborador.deletarColab);

module.exports = router;

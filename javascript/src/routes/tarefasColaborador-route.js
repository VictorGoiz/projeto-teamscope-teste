const express = require('express');
const router = express.Router();
const tarefasColaboradorController = require('../contollers/tarefasColaborador-controller');


router.get('/:id', tarefasColaboradorController.tarefasColaborador);

module.exports = router;
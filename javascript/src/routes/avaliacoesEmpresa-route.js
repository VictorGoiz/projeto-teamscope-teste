const express = require('express');
const router = express.Router();
const avaliacoesEmpresaController = require('../contollers/avaliacoesEmpresa-controller');



router.get('/', avaliacoesEmpresaController.avaliacoesEmpresa);

module.exports = router;

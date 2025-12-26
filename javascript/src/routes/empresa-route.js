const express = require('express')
const router = express.Router()
const empresaController = require('../contollers/empresa-controller')

router.put('/', empresaController.empresa)

module.exports = router;

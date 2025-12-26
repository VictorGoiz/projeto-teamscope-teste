const express = require('express');
const router = express.Router();
const iaController = require('../contollers/ia-controller');


router.get('/', iaController.ia);

module.exports = router;
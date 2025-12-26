const express = require('express');
const router = express.Router();
const loginController = require('../contollers/login-controller');

router.post('/', loginController.login);


module.exports = router;
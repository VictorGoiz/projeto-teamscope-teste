const express = require('express');
const router = express.Router();
const createTeamfController = require('../contollers/create-teamf-controller')


router.post('/', createTeamfController.createTeamf);

module.exports = router;

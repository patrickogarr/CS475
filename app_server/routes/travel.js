var express = require('express');
var router = express.Router();

const ctrlTravel = require('../controllers/travel');

router.get('/', ctrlTravel.travelList);

module.exports = router;
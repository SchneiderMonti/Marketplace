const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/miniatureController");
const auth = require("../services/authentication");
const upload = require('../services/uploadConfig');
const lim = require("../services/RoutingLimitation");






router.get('/game/:id', lim.validateGameId, ctrl.getMinisByGame)

router.get('/sell', auth.authenticateJWT , ctrl.getMinis)

router.get('/:id', ctrl.getMini)

router.post('/:id/bid', auth.authenticateJWT, ctrl.PlaceBid);

router.use(auth.authenticateJWT);

router.post('/add', upload.array('images', 10), ctrl.postMinis);


module.exports = router;
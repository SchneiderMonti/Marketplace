const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/miniatureController");
const auth = require("../services/authentication");
const upload = require('../services/uploadConfig');
const lim = require("../services/RoutingLimitation");
const purchase = require("../controllers/purchaseController");






router.get('/game/:id', lim.validateGameId, ctrl.getMinisByGame)

router.get('/sell', auth.authenticateJWT , ctrl.getMinis)

router.post('/buy', auth.authenticateJWT, purchase.processPurchase)

router.get('/purchases', auth.authenticateJWT, purchase.getPurchasedMinis);

router.get('/sold', auth.authenticateJWT, purchase.getSoldMinis);

router.get('/request', auth.authenticateJWT, purchase.getRequest);


router.get('/:id', ctrl.getMini)

router.post('/:id/bid', auth.authenticateJWT, ctrl.PlaceBid);

router.post('/:id/request', auth.authenticateJWT, purchase.SendRequest);


router.use(auth.authenticateJWT);

router.post('/add', upload.array('images', 10), ctrl.postMinis);


module.exports = router;
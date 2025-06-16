const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/miniatureController");
const auth = require("../services/authentication");
const upload = require('../services/uploadConfig');
const lim = require("../services/RoutingLimitation");
const purchase = require("../controllers/purchaseController");
const bidding = require("../controllers/biddingController");
const request = require("../controllers/requestController");






router.get('/game/:id', lim.validateGameId, ctrl.getMinisByGame)

router.get('/sell', auth.authenticateJWT , ctrl.getMinis)

router.post('/buy', auth.authenticateJWT, request.processPurchase)

router.get('/outRequest', auth.authenticateJWT, request.getOutRequests); //actually requests!

router.get('/sold', auth.authenticateJWT, purchase.getSoldMinis);

router.get('/bought', auth.authenticateJWT, purchase.getPurchasedMinis);

router.get('/request', auth.authenticateJWT, request.getRequest);

router.get('/:id', ctrl.getMini)

router.delete('/:id/delete', auth.authenticateJWT, ctrl.deleteMini);

router.put('/:id', auth.authenticateJWT, upload.array('images'), ctrl.updateMini);

router.post('/:id/bid', auth.authenticateJWT, bidding.PlaceBid);

router.get('/:id/history', bidding.getHistory);

router.post('/:id/request', auth.authenticateJWT, request.SendRequest);

router.post('/purchase/finalize', auth.authenticateJWT, purchase.finalizePurchase);



router.use(auth.authenticateJWT);

router.post('/add', upload.array('images', 10), ctrl.postMinis);


module.exports = router;
const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/miniatureController");
const auth = require("../services/authentication");
const upload = require('../services/uploadConfig');
const purchase = require("../controllers/purchaseController");
const bidding = require("../controllers/biddingController");
const request = require("../controllers/requestController");






router.get('/game/:id',ctrl.getMinisByGame) // User by the Marketplace {0 = 40k / 1 = AOS / 2 = TOW}

router.get('/sell', auth.authenticateJWT , ctrl.getMinis)   //Getting the items you sell

router.post('/buy', auth.authenticateJWT, request.processPurchase)  //

router.get('/outRequest', auth.authenticateJWT, request.getOutRequests); //Get requests you have sent!

router.get('/sold', auth.authenticateJWT, purchase.getSoldMinis);   // Get what you have sold!

router.get('/bought', auth.authenticateJWT, purchase.getPurchasedMinis);    //Get what you have bought!

router.get('/request', auth.authenticateJWT, request.getRequest);   // Get Requests other people sent you

router.get('/:id', ctrl.getMini)     // Used for MiniDetails (Marketplace)

router.delete('/:id/delete', auth.authenticateJWT, ctrl.deleteMini);    //Deleting one Miniature (requires the user who uploaded it)

router.put('/:id', auth.authenticateJWT, upload.array('images'), ctrl.updateMini);  // Updating a miniature

router.post('/:id/bid', auth.authenticateJWT, bidding.PlaceBid);    // Place a bidding

router.get('/:id/history', bidding.getHistory);     //On Marketplace displays the bidding history for others to check!

router.post('/:id/request', auth.authenticateJWT, request.SendRequest);     // allows logged in users to send requests

router.post('/purchase/finalize', auth.authenticateJWT, purchase.finalizePurchase);

router.post('/add', auth.authenticateJWT, upload.array('images', 10), ctrl.postMinis);  //Allows users to upload their own miniatures!


module.exports = router;
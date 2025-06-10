const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/miniatureController");
const auth = require("../services/authentication");



router.use(auth.authenticateJWT);

router.get('/', ctrl.getMinis)


router.post('/add', ctrl.postMinis)

module.exports = router;
const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/miniatureController");
const auth = require("../services/authentication");
const upload = require('../services/uploadConfig');



router.use(auth.authenticateJWT);

router.get('/', ctrl.getMinis)


router.post('/add', upload.array('images', 10), ctrl.postMinis);


module.exports = router;
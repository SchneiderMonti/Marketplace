const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/miniatureController");
const auth = require("../services/authentication");
const upload = require('../services/uploadConfig');




router.get('/', ctrl.getMinis)

router.use(auth.authenticateJWT);

router.post('/add', upload.array('images', 10), ctrl.postMinis);


module.exports = router;
const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/userController");
const auth = require('../services/authentication');

router.get("/", ctrl.getUsers);

router.post("/add", ctrl.addUser);

router.get('/me', auth.authenticateJWT, (req, res) => {
    res.json({
        user: req.user // contains id, name, username, isAdmin, email
    });
});

router.post("/update", auth.authenticateJWT, ctrl.updateUser)

router.delete("/delete", auth.authenticateJWT, ctrl.deleteUser)

module.exports = router;
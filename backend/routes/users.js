const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/userController");
const auth = require('../services/authentication');

router.get("/", ctrl.getUsers);

router.post("/add", ctrl.addUser);

// One of the most important routes for the frontend
// This is used for handling the current user and for preventing editing your user in params.
// This way i will never need /user/:id or similar. it doesn't even exist actually.

router.get('/me', auth.authenticateJWT, (req, res) => {
    res.json({
        user: req.user // contains id, name, username, isAdmin, email
    });
});

router.post("/update", auth.authenticateJWT, ctrl.updateUser)

router.delete("/delete", auth.authenticateJWT, ctrl.deleteUser)

module.exports = router;
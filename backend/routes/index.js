const express = require("express");
const req = require("express/lib/request");
const router = express.Router();
const authenticationService = require("../services/authentication");
const userModel = require("../models/userModel");

// login will create a JWT via authentication Service
router
    .route("/login")
    .get((req, res) => {
        res.json("login");
    })
    .post((req, res) => {
        userModel.getUsers()
            .then((users) => {authenticationService.authenticateUser(req.body, users, res);})
            .catch((err) => {
                res.sendStatus(500);
            });
    });


//logout "deletes" the user id
router.get("/logout", (req, res) => {
    res.cookie("accessToken", "", {
        httpOnly: true,
        sameSite: 'lax',
        secure: false,   // or true, depending on your setup
        maxAge: 0,
    });
    res.json({ message: "Logged out successfully" });
});

router.get("/", (req, res) => {
    res.send("Hello World! This is a test!")
});



module.exports = router;
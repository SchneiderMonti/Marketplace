const userModel = require("../models/userModel");
const fs = require("fs");
const path = require("path");

function getUsers(req, res, next) {
    userModel.getUsers()
        .then((users) => res.json({users}))
        .catch((err) => {
            res.status(500);
            next(err);
        });
}

async function addUser(req, res, next) {
    try {
        const user = await userModel.registerUser({...req.body});
        // res.redirect(`/users/${user.user_id}`);
        res.json(user);
    } catch (err) {
        res.json("The query failed with error: " + err);
    }
}

module.exports = {
    getUsers,
    addUser,
}
const userModel = require("../models/userModel");
const fs = require("fs");
const path = require("path");

function getUsers(req, res, next) {
    userModel.getUsers()
        .then((users) => res.json({users}))
        .catch((err) => {
            res.status(500).json({ message: "The query failed", error: err.message });
        });
}

async function addUser(req, res, next) {
    try {
        const user = await userModel.registerUser({...req.body});
        // res.redirect(`/users/${user.user_id}`);
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: "The query failed", error: err.message });    }
}

async function updateUser(req, res, next) {
    try {
        const userId = Number(req.user.id);
        const user = await userModel.updateUser({...req.body, id: userId});
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: "The query failed", error: err.message });    }
}

async function deleteUser(req, res, next) {
    try {
        const userId = Number(req.user.id);
        const user = await userModel.deleteUser(userId);
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: "The query failed", error: err.message });
    }
}

module.exports = {
    getUsers,
    addUser,
    updateUser,
    deleteUser,
}
const miniature = require("../models/miniatureModel");
const purchaseModel = require("../models/purchaseModel");
const fs = require("fs");
const path = require("path");

async function processPurchase(req, res, next) {
    try {
        const userId = req.user.id;
        const cartItems = req.body.cartItems;  // Array of ids from frontend

        for (const itemId of cartItems) {
            await miniature.markMinisAsBought(itemId);   // set isBought=true for each
            await purchaseModel.createPurchase(userId, itemId);  // store purchase per item
        }

        res.json({ message: "Purchase completed successfully!" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Purchase failed", error: err.message });
    }
}

function getPurchasedMinis(req, res, next) {
        const userId = req.user.id;

        purchaseModel.getPurchasedMinisByUser(userId)
        .then((minis) => {res.json(minis)})
        .catch((err) => {
            res.status(500).json({ message: "Could not load Purchases", error: err.message });
        })
}

function getSoldMinis(req, res, next) {
    const userId = req.user.id;

    purchaseModel.getSoldMinisByUser(userId)
        .then((minis) => {res.json(minis)})
        .catch((err) => {
            res.status(500).json({ message: "Could not load Sold Items", error: err.message });
        })
}

async function SendRequest(req, res) {
    const id = req.params.id;  // miniature id
    const userId = req.user.id; // authenticated user from JWT middleware
    const { requestText } = req.body;  // optional message from frontend

    try {
        const existingMini = await miniature.getMini(id);
        if (existingMini.length === 0) {
            return res.status(404).json({ message: "Miniature not found" });
        }

        // Create the request (purchase request)
        await purchaseModel.createPurchase(userId, id, requestText);

        res.json({ message: "Purchase request successfully sent!" });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

function getRequest(req, res, next) {
    const userId = req.user.id;

    purchaseModel.getRequest(userId)
        .then((minis) => {res.json(minis)})
        .catch((err) => {
            res.status(500).json({ message: "Could not load Sold Items", error: err.message });
        })
}

module.exports = {
    processPurchase,
    getPurchasedMinis,
    getSoldMinis,
    SendRequest,
    getRequest,
}
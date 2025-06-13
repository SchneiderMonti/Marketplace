const miniature = require("../models/miniatureModel");
const purchaseModel = require("../models/purchaseModel");
const fs = require("fs");
const path = require("path");

async function processPurchase(req, res, next) {
    try {
        const userId = req.user.id;
        const cartItems = req.body.cartItems;  // Array of ids from frontend

        // 1️⃣ Mark miniatures as bought
        await miniature.markMinisAsBought(cartItems);

        // 2️⃣ Log purchase in purchases table
        await purchaseModel.createPurchase(userId, cartItems);

        res.json({ message: "Purchase completed successfully!" });
    } catch (err) {
        res.status(500).json({ message: "Purchase failed", error: err.message });
    }
}

module.exports = {
    processPurchase,
}
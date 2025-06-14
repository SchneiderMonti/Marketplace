const purchaseModel = require("../models/purchaseModel");

async function finalizePurchase(req, res, next) {
    const sellerId = req.user.id;  // Seller comes from JWT (safer)
    const { miniatureId, buyerId, finalPrice } = req.body;

    try {
        await purchaseModel.finalizePurchase(miniatureId, buyerId, sellerId, finalPrice);
        res.json({ message: "Purchase finalized successfully!" });
    } catch (err) {
        console.error(err);
        res.status(500);
        next(err);
    }
}

function getSoldMinis(req, res, next) {
    const userId = req.user.id;

    purchaseModel.getSoldMinisByUser(userId)
        .then((minis) => {res.json(minis)})
        .catch((err) => {
            res.status(500).json({ message: "Could not load Sold Items", error: err.message });
        })
}

function getPurchasedMinis(req, res, next) {
    const userId = req.user.id;

    purchaseModel.getPurchasedMinisByUser(userId)
        .then((minis) => {res.json(minis)})
        .catch((err) => {
            res.status(500).json({ message: "Could not load Sold Items", error: err.message });
        })
}


module.exports = {
    finalizePurchase,
    getSoldMinis,
    getPurchasedMinis
};
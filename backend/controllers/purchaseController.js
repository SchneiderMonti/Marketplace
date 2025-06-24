const purchaseModel = require("../models/purchaseModel");


// Finalize Purchase is used for the seller to accept requests from a buyer
async function finalizePurchase(req, res, next) {
    const sellerId = req.user.id;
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

// For a User to get the Miniatures he sold
function getSoldMinis(req, res, next) {
    const userId = req.user.id;

    purchaseModel.getSoldMinisByUser(userId)
        .then((minis) => {res.json(minis)})
        .catch((err) => {
            res.status(500).json({ message: "Could not load Sold Items", error: err.message });
        })
}

// For a user to get the miniatures purchased
function getPurchasedMinis(req, res, next) {
    const userId = req.user.id;

    purchaseModel.getPurchasedMinisByUser(userId)
        .then((minis) => {res.json(minis)})
        .catch((err) => {
            res.status(500).json({ message: "Could not load Bought Items", error: err.message });
        })
}


module.exports = {
    finalizePurchase,
    getSoldMinis,
    getPurchasedMinis
};
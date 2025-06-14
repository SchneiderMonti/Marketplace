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

module.exports = {
    finalizePurchase,
};
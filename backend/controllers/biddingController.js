const biddingModel = require("../models/biddingModel");
const miniature = require("../models/miniatureModel");

function getHistory(req, res, next) {
    const Id = req.params.id;

    biddingModel.getBiddingHistory(Id)
        .then((history) => {res.json(history)})
        .catch((err) => {
            res.status(500).json({ message: "Could not load the bidding list", error: err.message });
        })
}

async function PlaceBid(req, res) {
    const id = req.params.id;  // miniatureId
    const userId = req.user.id;
    const bidAmount = parseFloat(req.body.bidAmount);

    try {
        // 1️⃣ Get current price from DB
        const existingMini = await miniature.getMini(id); // This should give you the full mini object

        const currentHighest = existingMini.currentPrice || existingMini.price;

        if (bidAmount <= currentHighest) {
            return res.status(400).json({ message: "Your bid must be higher than the current price!" });
        }

        // 2️⃣ Update the miniature's currentPrice
        await biddingModel.PlaceBid(id, bidAmount);

        // 3️⃣ Insert into bidding_history
        await biddingModel.addBidding({ id, userId, bidAmount });

        res.json({ message: "Bid successfully placed!" });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

module.exports = {
    getHistory,
    PlaceBid,
}
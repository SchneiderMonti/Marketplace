const biddingModel = require("../models/biddingModel");
const miniature = require("../models/miniatureModel");

// I will not comment on every function in my controllers or models since the names are pretty self explaining.
// I will tho comment on parts of functions where i essentially think it's needed.
// EVERY Time req.user.id is used it fetches the user from authentication service!

// Controller to fetch the bidding History of a specific Miniature

function getHistory(req, res, next) {
    const Id = req.params.id;

    biddingModel.getBiddingHistory(Id)
        .then((history) => {res.json(history)})
        .catch((err) => {
            res.status(500).json({ message: "Could not load the bidding list", error: err.message });
        })
}

// Controller that allows the user to place a bidding on a Miniature

async function PlaceBid(req, res) {
    const id = req.params.id;  // miniatureId
    const userId = req.user.id;
    const bidAmount = parseFloat(req.body.bidAmount);

    try {
        // Get current price from DB in order to compare currentHighest price
        const existingMini = await miniature.getMini(id); // This should give you the full mini object

        const currentHighest = existingMini.currentPrice || existingMini.price;

        if (bidAmount <= currentHighest) {
            return res.status(400).json({ message: "Your bid must be higher than the current price!" });
        }

        // Update the miniature's currentPrice
        await biddingModel.PlaceBid(id, bidAmount);

        // Insert into bidding_history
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
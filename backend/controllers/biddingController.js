const biddingModel = require("../models/biddingModel");

function getHistroy(req, res, next) {
    const Id = req.params.id;

    biddingModel.getBiddingHistory(Id)
        .then((history) => {res.json(history)})
        .catch((err) => {
            res.status(500).json({ message: "Could not load the bidding list", error: err.message });
        })
}

module.exports = {
    getHistroy,
}
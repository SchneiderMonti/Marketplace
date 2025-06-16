const miniature = require("../models/miniatureModel");
const bidding = require("../models/biddingModel");
const fs = require("fs");
const path = require("path");


function getMinis(req, res, next) {
    const userId = Number(req.user.id);
    miniature.getMinis(userId)
        .then((minis) => res.json({minis}))
        .catch((err) => {
            res.status(500);
            next(err);
        });
}

async function postMinis(req, res, next) {
    try {
        const userId = req.user.id;
        const {
            game, title, pieces, assembled, colored,
            minicondi, price, isAuction, description, includesCards
        } = req.body;

        // 1. Create the miniature post
        const mini = await miniature.addMinis({
            userId,
            game,
            title,
            pieces,
            assembled,
            colored,
            minicondi,
            price,
            isAuction,
            image: null, // optional or can be removed
            description,
            includesCards
        });

        const miniId = mini.user_id;

        // 2. Save each uploaded image to a separate DB table
        if (req.files && req.files.length > 0) {
            for (const file of req.files) {
                await miniature.addImage({
                    miniatureId: miniId,
                    filename: file.filename,
                    path: file.path
                });
            }
        }
        console.log(req.body.title);
        res.status(201).json({ message: 'Miniature created', miniId });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: `The query failed: ${err.message}`,
            error: err.message  // This gives you the real cause!
        });
    }
}

function getMini(req, res, next) {
    const id = req.params.id;

    miniature.getMini(id)
        .then((minis) => res.json({minis}))
        .catch((err) => {
            res.status(500);
            next(err);
        });
}

function getMinisByGame(req, res, next) {
    const id = req.params.id;

    miniature.getMinisByGame(id)
        .then((minis) => res.json({minis}))
        .catch((err) => {
            res.status(500);
            next(err);
        });
}

async function PlaceBid(req, res) {
    const id = req.params.id;  // miniatureId
    const userId = req.user.id;
    const bidAmount = parseFloat(req.body.bidAmount);

    try {
        // 1️⃣ Get current price from DB
        const existingMini = await miniature.getMini(id); // This should give you the full mini object
        const currentMini = existingMini[0]; // because you likely return an array

        const currentHighest = currentMini.currentPrice || currentMini.price;

        if (bidAmount <= currentHighest) {
            return res.status(400).json({ message: "Your bid must be higher than the current price!" });
        }

        // 2️⃣ Update the miniature's currentPrice
        await miniature.PlaceBid(id, bidAmount);

        // 3️⃣ Insert into bidding_history
        await bidding.addBidding({ id, userId, bidAmount });

        res.json({ message: "Bid successfully placed!" });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

async function deleteMini(req, res, next) {
    try {
        const miniId = req.params.id;

        // You pass the miniId to your model function
        const result = await miniature.deleteMini(miniId);

        res.json(result);
    } catch (err) {
        res.status(500).json({ message: "The query failed", error: err.message });
    }
}

async function updateMini(req, res, next) {
    try {
        const userId = req.user.id;
        const miniId = req.params.id;

        // Extract form fields from req.body
        const {
            game, title, pieces, assembled, colored,
            minicondi, price, isAuction, description, includesCards
        } = req.body;

        // Convert fields into correct types
        const parsedMiniData = {
            id: miniId,
            userId,
            game: parseInt(game),
            title,
            pieces: parseInt(pieces),
            assembled: assembled === '1' || assembled === 1,
            colored: colored === '1' || colored === 1,
            minicondi,
            price: parseFloat(price),
            isAuction: isAuction === '1' || isAuction === 1,
            image: null, // optional
            description,
            includesCards: includesCards === '1' || includesCards === 1
        };

        // Update miniature
        const mini = await miniature.updateMini(parsedMiniData);

        // Optional: handle image update
        if (req.files && req.files.length > 0) {
            await miniature.deleteImagesForMini(miniId);
            for (const file of req.files) {
                await miniature.addImage({
                    miniatureId: miniId,
                    filename: file.filename,
                    path: file.path
                });
            }
        }

        res.status(200).json({ message: 'Miniature updated successfully' });

    } catch (err) {
        console.error(err);
        res.status(500).json({
            message: `The query failed: ${err.message}`,
            error: err.message
        });
    }
}


module.exports = {
    postMinis,
    getMinis,
    getMini,
    getMinisByGame,
    PlaceBid,
    deleteMini,
    updateMini,
}

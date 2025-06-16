const {config: db} = require("../services/database");
const {getMini} = require("./miniatureModel");


const addBidding = async ({ id, userId, bidAmount }) => {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO bidding (miniatureId, userId, bidAmount)
            VALUES (?, ?, ?)
        `;
        db.query(sql, [ id, userId, bidAmount], (err, result) => {
            if (err) return reject(err);
            resolve(result.insertId);
        });
    });
};

const getBiddingHistory = (id) =>
    new Promise((resolve, reject) => {
        db.query("SELECT * FROM bidding WHERE miniatureId = ?", [id], (err, results) =>
            err ? reject(err) : resolve(results),
        );
    });

const PlaceBid = (id, newPrice) =>
    new Promise((resolve, reject) => {
        db.query(
            "UPDATE miniatures SET currentPrice = ? WHERE id = ?",
            [newPrice, id],
            (err, results) => err ? reject(err) : resolve(results)
        );
    });

module.exports = {
    addBidding,
    getBiddingHistory,
    PlaceBid,
};
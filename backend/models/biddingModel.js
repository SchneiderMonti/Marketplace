const db = require("../services/database");
const {getMini} = require("./miniatureModel");


const addBidding = async ({ id, userId, bidAmount }) => {
    const sql = `
        INSERT INTO bidding (miniatureId, userId, bidAmount)
        VALUES (?, ?, ?)
    `;
    const [result] = await db.query(sql, [id, userId, bidAmount]);
    return result.insertId;
};

const getBiddingHistory = async (id) => {
    const sql = `
        SELECT bidding.*, users.username
        FROM bidding
        INNER JOIN users ON bidding.userId = users.id
        WHERE bidding.miniatureId = ?
        ORDER BY bidding.bidAmount DESC
    `;
    const [results] = await db.query(sql, [id]);
    return results;
};

const PlaceBid = async (id, newPrice) => {
    const sql = "UPDATE miniatures SET currentPrice = ? WHERE id = ?";
    const [results] = await db.query(sql, [newPrice, id]);
    return results;
};

module.exports = {
    addBidding,
    getBiddingHistory,
    PlaceBid,
};
const {resolve} = require("node:dns");
const db = require("../services/database").config;


const createPurchase = async (userId, cartItems) => {
    return new Promise((resolve, reject) => {
        const sql = `INSERT INTO purchases (userId, boughtItems) VALUES (?, ?)`;
        db.query(sql, [userId, JSON.stringify(cartItems)], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

module.exports = {
    createPurchase,
}
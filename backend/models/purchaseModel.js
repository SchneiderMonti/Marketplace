const {resolve} = require("node:dns");
const db = require("../services/database").config;


const createPurchase = async (userId, miniId) => {
    return new Promise((resolve, reject) => {
        const sql = `INSERT INTO purchases (userId, miniatureId) VALUES (?, ?)`;
        db.query(sql, [userId, miniId], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};


const getPurchasedMinisByUser = (userId) =>
    new Promise((resolve, reject) => {
        db.query(`
            SELECT m.*, p.purchaseDate
            FROM purchases p
            JOIN miniatures m ON p.miniatureId = m.id
            WHERE p.userId = ?
        `, [userId], async (err, miniatures) => {
            if (err) return reject(err);

            const promises = miniatures.map(mini => {
                return new Promise((res, rej) => {
                    db.query("SELECT * FROM miniature_images WHERE miniature_id = ?", [mini.id], (err2, images) => {
                        if (err2) return rej(err2);

                        const publicImages = images.map(img => ({
                            ...img,
                            url: `http://localhost:3000/${img.path}`
                        }));

                        res({ ...mini, images: publicImages });
                    });
                });
            });

            try {
                const minisWithImages = await Promise.all(promises);
                resolve(minisWithImages);
                console.log("Fetching purchases for userId:", userId);
            } catch (e) {
                reject(e);
            }
        });
    });

const getSoldMinisByUser = async (userId) => {
    return new Promise((resolve, reject) => {
        const sql = `SELECT * FROM miniatures WHERE userId = ? AND isBought = 1`;
        db.query(sql, [userId], (err, results) => {
            if (err) return reject(err);
            resolve(results);
        });
    });
};

module.exports = {
    createPurchase,
    getPurchasedMinisByUser,
    getSoldMinisByUser,
}
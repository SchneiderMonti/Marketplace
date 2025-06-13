const {resolve} = require("node:dns");
const db = require("../services/database").config;


const createPurchase = async (userId, miniatureId, requestText) => {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO purchases (userId, miniatureId, requestText, purchaseDate)
            VALUES (?, ?, ?, NOW())
                ON DUPLICATE KEY UPDATE requestText = VALUES(requestText), purchaseDate = NOW()
        `;
        db.query(sql, [userId, miniatureId, requestText], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};


const getPurchasedMinisByUser = (userId) =>
    new Promise((resolve, reject) => {
        const sql = `
            SELECT 
                m.*, 
                p.purchaseDate, 
                s.id AS sellerId, 
                s.email AS sellerEmail, 
                s.username AS sellerUsername
            FROM purchases p
            JOIN miniatures m ON p.miniatureId = m.id
            JOIN users s ON m.userId = s.id
            WHERE p.userId = ?
        `;

        db.query(sql, [userId], async (err, miniatures) => {
            if (err) return reject(err);

            const promises = miniatures.map(mini => {
                return new Promise((res, rej) => {
                    db.query("SELECT * FROM miniature_images WHERE miniature_id = ?", [mini.id], (err2, images) => {
                        if (err2) return rej(err2);

                        const publicImages = images.map(img => ({
                            ...img,
                            url: `http://localhost:3000/${img.path}`
                        }));

                        res({
                            ...mini,
                            images: publicImages,
                            sellerId: mini.sellerId,
                            sellerEmail: mini.sellerEmail,
                            sellerUsername: mini.sellerUsername
                        });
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

const getSoldMinisByUser = (userId) =>
    new Promise((resolve, reject) => {
        const sql = `
            SELECT
                m.*,
                p.id AS buerId,
                u.username AS buyerUsername
            FROM miniatures m
                     JOIN purchases p ON m.id = p.miniatureId
                     JOIN users u ON p.userId = u.id
            WHERE m.userId = ? AND m.isBought = 1
        `;
        db.query(sql, [userId], async (err, miniatures) => {
            if (err) return reject(err);

            const promises = miniatures.map(mini => {
                return new Promise((res, rej) => {
                    db.query("SELECT * FROM miniature_images WHERE miniature_id = ?", [mini.id], (err2, images) => {
                        if (err2) return rej(err2);

                        const publicImages = images.map(img => ({
                            ...img,
                            url: `http://localhost:3000/${img.path}`
                        }));

                        // include buyer info
                        res({
                            ...mini,
                            images: publicImages,
                            buyerId: mini.buyerId,
                            buyerEmail: mini.buyerEmail
                        });
                    });
                });
            });

            try {
                const minisWithImages = await Promise.all(promises);
                resolve(minisWithImages);
            } catch (e) {
                reject(e);
            }
        });
    });


const getRequest = (userId) =>
    new Promise((resolve, reject) => {
        const sql = `
            SELECT
                m.*,
                p.id AS buyerId,
                u.email AS buyerEmail,
                u.username AS buyerUsername
            FROM miniatures m
                     JOIN purchases p ON m.id = p.miniatureId
                     JOIN users u ON p.userId = u.id
            WHERE m.userId = ? 
        `;
        db.query(sql, [userId], async (err, miniatures) => {
            if (err) return reject(err);

            const promises = miniatures.map(mini => {
                return new Promise((res, rej) => {
                    db.query("SELECT * FROM miniature_images WHERE miniature_id = ?", [mini.id], (err2, images) => {
                        if (err2) return rej(err2);

                        const publicImages = images.map(img => ({
                            ...img,
                            url: `http://localhost:3000/${img.path}`
                        }));

                        // include buyer info
                        res({
                            ...mini,
                            images: publicImages,
                            buyerId: mini.buyerId,
                            buyerEmail: mini.buyerEmail
                        });
                    });
                });
            });

            try {
                const minisWithImages = await Promise.all(promises);
                resolve(minisWithImages);
            } catch (e) {
                reject(e);
            }
        });
    });


module.exports = {
    createPurchase,
    getPurchasedMinisByUser,
    getSoldMinisByUser,
    getRequest,
}
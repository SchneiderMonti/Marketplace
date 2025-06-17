const db = require("../services/database").config;
const backendUrl = process.env.BACKEND_URL;
//const backendUrl = 'http://localhost:3000'; // This is for working on the local branch


const finalizePurchase = async (miniatureId, buyerId, sellerId, finalPrice) => {
    return new Promise((resolve, reject) => {

        db.beginTransaction(async (err) => {
            if (err) {
                return reject(err);
            }

            try {
                // 1️⃣ Mark miniature as bought
                await new Promise((res, rej) => {
                    db.query(
                        `UPDATE miniatures SET isBought = 1 WHERE id = ?`,
                        [miniatureId],
                        (err) => err ? rej(err) : res()
                    );
                });

                // 2️⃣ Insert into purchases
                await new Promise((res, rej) => {
                    db.query(
                        `INSERT INTO purchases (miniatureId, buyerId, sellerId, finalPrice) VALUES (?, ?, ?, ?)`,
                        [miniatureId, buyerId, sellerId, finalPrice],
                        (err) => err ? rej(err) : res()
                    );
                });

                // 3️⃣ Delete other requests except buyer
                await new Promise((res, rej) => {
                    db.query(
                        `DELETE FROM requests WHERE miniatureId = ? AND userId != ?`,
                        [miniatureId, buyerId],
                        (err) => err ? rej(err) : res()
                    );
                });

                // ✅ Commit
                db.commit((err) => {
                    if (err) return reject(err);
                    resolve();
                });

            } catch (err) {
                db.rollback(() => {
                    reject(err);
                });
            }
        });
    });
};


const getSoldMinisByUser = (userId) =>
    new Promise((resolve, reject) => {

        const sql = `
            SELECT
                m.*,
                r.id AS requestId,
                u.username AS buyerUsername
            FROM miniatures m
                     JOIN requests r ON m.id = r.miniatureId
                     JOIN users u ON r.userId = u.id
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
                            url: `${backendUrl}/${img.path}`
                        }));

                        res({
                            ...mini,
                            images: publicImages,
                            requestId: mini.requestId,
                            buyerUsername: mini.buyerUsername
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

const getPurchasedMinisByUser = (userId) =>
    new Promise((resolve, reject) => {
        const sql = `
            SELECT
                m.*,
                p.purchaseDate,
                p.finalPrice,
                s.id AS sellerId,
                s.username AS sellerUsername,
                s.email AS sellerEmail
            FROM purchases p
            JOIN miniatures m ON p.miniatureId = m.id
            JOIN users s ON p.sellerId = s.id
            WHERE p.buyerId = ?
        `;

        db.query(sql, [userId], async (err, miniatures) => {
            if (err) return reject(err);

            const promises = miniatures.map(mini => {
                return new Promise((res, rej) => {
                    db.query("SELECT * FROM miniature_images WHERE miniature_id = ?", [mini.id], (err2, images) => {
                        if (err2) return rej(err2);

                        const publicImages = images.map(img => ({
                            ...img,
                            url: `${backendUrl}/${img.path}`
                        }));

                        res({
                            ...mini,
                            images: publicImages,
                            sellerId: mini.sellerId,
                            sellerUsername: mini.sellerUsername,
                            sellerEmail: mini.sellerEmail,
                            purchaseDate: mini.purchaseDate,
                            finalPrice: mini.finalPrice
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
    finalizePurchase,
    getSoldMinisByUser,
    getPurchasedMinisByUser,
}
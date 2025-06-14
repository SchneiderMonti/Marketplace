const db = require("../services/database").config;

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

module.exports = {
    finalizePurchase,
}
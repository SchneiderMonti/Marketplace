const db = require("../services/database");
const backendUrl = process.env.BACKEND_URL;
//const backendUrl = 'http://localhost:3000'; // This is for working on the local branch

// finalizePurchase is for the seller to accept the request of a buyer
const finalizePurchase = async (miniatureId, buyerId, sellerId, finalPrice) => {
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        // 1️⃣ Mark miniature as bought
        await connection.query(
            `UPDATE miniatures SET isBought = 1 WHERE id = ?`,
            [miniatureId]
        );

        // 2️⃣ Insert into purchases
        await connection.query(
            `INSERT INTO purchases (miniatureId, buyerId, sellerId, finalPrice) VALUES (?, ?, ?, ?)`,
            [miniatureId, buyerId, sellerId, finalPrice]
        );

        // 3️⃣ Delete other requests except buyer
        await connection.query(
            `DELETE FROM requests WHERE miniatureId = ? AND userId != ?`,
            [miniatureId, buyerId]
        );

        // ✅ Commit
        await connection.commit();
    } catch (err) {
        await connection.rollback();
        throw err;
    } finally {
        connection.release();
    }
};

const getSoldMinisByUser = async (userId) => {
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

    try {
        const [miniatures] = await db.query(sql, [userId]);

        const minisWithImages = await Promise.all(miniatures.map(async (mini) => {
            const [images] = await db.query(
                "SELECT * FROM miniature_images WHERE miniature_id = ?",
                [mini.id]
            );

            const publicImages = images.map(img => ({
                ...img,
                url: `${backendUrl}/${img.path}`
            }));

            return {
                ...mini,
                images: publicImages,
                requestId: mini.requestId,
                buyerUsername: mini.buyerUsername
            };
        }));

        return minisWithImages;

    } catch (err) {
        throw err;
    }
};
const getPurchasedMinisByUser = async (userId) => {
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

    try {
        const [miniatures] = await db.query(sql, [userId]);

        const minisWithImages = await Promise.all(miniatures.map(async (mini) => {
            const [images] = await db.query(
                "SELECT * FROM miniature_images WHERE miniature_id = ?",
                [mini.id]
            );

            const publicImages = images.map(img => ({
                ...img,
                url: `${backendUrl}/${img.path}`
            }));

            return {
                ...mini,
                images: publicImages,
                sellerId: mini.sellerId,
                sellerUsername: mini.sellerUsername,
                sellerEmail: mini.sellerEmail,
                purchaseDate: mini.purchaseDate,
                finalPrice: mini.finalPrice
            };
        }));

        return minisWithImages;

    } catch (err) {
        throw err;
    }
};

module.exports = {
    finalizePurchase,
    getSoldMinisByUser,
    getPurchasedMinisByUser,
}
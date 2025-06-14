const db = require("../services/database").config;

// CREATE REQUEST FUNCTION (was: createPurchase)
const createRequest = async (userId, miniatureId, requestText) => {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO requests (userId, miniatureId, requestText, requestDate)
            VALUES (?, ?, ?, NOW())
            ON DUPLICATE KEY UPDATE requestText = VALUES(requestText), requestDate = NOW()
        `;
        db.query(sql, [userId, miniatureId, requestText], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

// GET REQUESTS THE USER SENT (formerly getPurchasedMinisByUser → now: getMyRequests)
const getMyRequests = (userId) =>
    new Promise((resolve, reject) => {
        const sql = `
            SELECT
                m.*,
                r.requestDate,
                r.requestText
            FROM requests r
                     JOIN miniatures m ON r.miniatureId = m.id
            WHERE r.userId = ?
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
                            requestDate: mini.requestDate,
                            requestText: mini.requestText
                        });
                    });
                });
            });

            try {
                const minisWithImages = await Promise.all(promises);
                resolve(minisWithImages);
                console.log("Fetching requests for userId:", userId);
            } catch (e) {
                reject(e);
            }
        });
    });

// GET MINIATURES THE USER SOLD (was: getSoldMinisByUser)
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
                            url: `http://localhost:3000/${img.path}`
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

// GET REQUESTS RECEIVED BY THE SELLER (was: getRequest)
const getIncomingRequests = (userId) =>
    new Promise((resolve, reject) => {
        const sql = `
            SELECT
                m.*,
                r.id AS requestId,
                r.userId AS buyerId,
                r.requestText AS requestText,
                u.email AS buyerEmail,
                u.username AS buyerUsername
            FROM miniatures m
                     JOIN requests r ON m.id = r.miniatureId
                     JOIN users u ON r.userId = u.id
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

                        res({
                            ...mini,
                            images: publicImages,
                            requestId: mini.requestId,
                            buyerEmail: mini.buyerEmail,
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


module.exports = {
    createRequest,
    getMyRequests,
    getSoldMinisByUser,
    getIncomingRequests,
};
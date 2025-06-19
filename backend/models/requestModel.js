const db = require("../services/database");
const backendUrl = process.env.BACKEND_URL;
//const backendUrl = 'http://localhost:3000'; // This is for working on the local branch

// CREATE REQUEST FUNCTION (was: createPurchase)
const createRequest = async (userId, miniatureId, requestText) => {
    const sql = `
        INSERT INTO requests (userId, miniatureId, requestText, requestDate)
        VALUES (?, ?, ?, NOW())
        ON DUPLICATE KEY UPDATE requestText = VALUES(requestText), requestDate = NOW()
    `;

    try {
        const [result] = await db.query(sql, [userId, miniatureId, requestText]);
        return result;
    } catch (err) {
        throw err;
    }
};

// GET REQUESTS THE USER SENT (formerly getPurchasedMinisByUser → now: getMyRequests)
const getMyRequests = async (userId) => {
    const sql = `
        SELECT
            m.*,
            r.requestDate,
            r.requestText
        FROM requests r
        JOIN miniatures m ON r.miniatureId = m.id
        WHERE r.userId = ? AND m.isBought != 1
    `;

    try {
        const [miniatures] = await db.query(sql, [userId]);

        const minisWithImages = await Promise.all(miniatures.map(async (mini) => {
            const [images] = await db.query("SELECT * FROM miniature_images WHERE miniature_id = ?", [mini.id]);

            const publicImages = images.map(img => ({
                ...img,
                url: `${backendUrl}/${img.path}`
            }));

            return {
                ...mini,
                images: publicImages,
                requestDate: mini.requestDate,
                requestText: mini.requestText
            };
        }));

        console.log("Fetching requests for userId:", userId);
        return minisWithImages;
    } catch (err) {
        throw err;
    }
};
// GET MINIATURES THE USER SOLD (was: getSoldMinisByUser)


// GET REQUESTS RECEIVED BY THE SELLER (was: getRequest)
const getIncomingRequests = async (userId) => {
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
        WHERE m.userId = ? AND m.isBought != 1
    `;

    try {
        const [miniatures] = await db.query(sql, [userId]);

        const minisWithImages = await Promise.all(miniatures.map(async (mini) => {
            const [images] = await db.query("SELECT * FROM miniature_images WHERE miniature_id = ?", [mini.id]);

            const publicImages = images.map(img => ({
                ...img,
                url: `${backendUrl}/${img.path}`
            }));

            return {
                ...mini,
                images: publicImages,
                requestId: mini.requestId,
                buyerEmail: mini.buyerEmail,
                buyerUsername: mini.buyerUsername
            };
        }));

        return minisWithImages;
    } catch (err) {
        throw err;
    }
};

module.exports = {
    createRequest,
    getMyRequests,
    getIncomingRequests,
};
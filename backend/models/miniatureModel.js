const {resolve} = require("node:dns");
const db = require("../services/database");
const backendUrl = process.env.BACKEND_URL;         // This is defined in .env cause i needed this multiple times and easy to maintain


const getMinis = async (userId) => {
    try {
        const [miniatures] = await db.query(
            "SELECT * FROM miniatures WHERE userId = ? AND isBought != 1",
            [userId]
        );

        const minisWithData = await Promise.all(
            miniatures.map(async (mini) => {
                // Get images
                const [images] = await db.query(
                    "SELECT * FROM miniature_images WHERE miniature_id = ?",
                    [mini.id]
                );

                const publicImages = images.map(img => ({
                    ...img,
                    url: `${backendUrl}/${img.path}`,
                }));

                // Get bid count
                const [[{ totalBids }]] = await db.query(
                    "SELECT COUNT(*) AS totalBids FROM bidding WHERE miniatureId = ?",
                    [mini.id]
                );

                // Get request count
                const [[{ totalRequests }]] = await db.query(
                    "SELECT COUNT(*) AS totalRequests FROM requests WHERE miniatureId = ?",
                    [mini.id]
                );

                return {
                    ...mini,
                    images: publicImages,
                    bidCount: totalBids,
                    requestCount: totalRequests,
                };
            })
        );

        return { minis: minisWithData };
    } catch (err) {
        throw err;
    }
};

// First we define what values are to be expected within this query

const addMinis = async ({ userId, game, title, pieces, assembled, colored, minicondi, price, isAuction, image, description, includesCards }) => {
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + 30); // Adds 30 days

    const sql = `
        INSERT INTO miniatures (
            userId, game, title, pieces, assembled, colored, minicondi, price, isAuction, image, description, includesCards, currentPrice, expirationDate
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
        userId,
        game,
        title,
        pieces,
        assembled,
        colored,
        minicondi,
        price,
        isAuction,
        image,
        description,
        includesCards,
        price,            // currentPrice
        expirationDate    // expiration
    ];

    const [result] = await db.query(sql, values);

    return {
        user_id: result.insertId,
        userId,
        game,
        title,
        pieces,
        assembled,
        colored,
        minicondi,
        price,
        isAuction,
        image,
        description,
        includesCards,
        expirationDate
    };
};

const addImage = async ({ miniatureId, filename, path }) => {
    const sql = `
        INSERT INTO miniature_images (miniature_id, filename, path)
        VALUES (?, ?, ?)
    `;

    const [result] = await db.query(sql, [miniatureId, filename, path]);
    return result.insertId;
};

const getMini = async (id) => {
    const [results] = await db.query("SELECT * FROM miniatures WHERE id = ?", [id]);

    if (results.length === 0) return null;

    const mini = results[0];

    const [images] = await db.query("SELECT * FROM miniature_images WHERE miniature_id = ?", [mini.id]);

    const publicImages = images.map(img => ({
        ...img,
        url: `${backendUrl}/${img.path}`
    }));

    return { ...mini, images: publicImages };
};

const getMinisByGame = async (gameId) => {
    const sql = `
        SELECT * FROM miniatures 
        WHERE game = ? 
        AND isBought = 0 
        AND (expirationDate IS NULL OR expirationDate > NOW())
    `;

    try {
        const [miniatures] = await db.query(sql, [gameId]);

        const promises = miniatures.map(async (mini) => {
            const [images] = await db.query("SELECT * FROM miniature_images WHERE miniature_id = ?", [mini.id]);

            const publicImages = images.map(img => ({
                ...img,
                url: `${backendUrl}/${img.path}`
            }));

            return { ...mini, images: publicImages };
        });

        return await Promise.all(promises);
    } catch (err) {
        throw err;
    }
};

const PlaceBid = async (id, newPrice) => {
    const [results] = await db.query(
        "UPDATE miniatures SET currentPrice = ? WHERE id = ?",
        [newPrice, id]
    );
    return results;
};



const markMinisAsBought = async (ids) => {
    const [result] = await db.query(
        `UPDATE miniatures SET isBought = 1 WHERE id IN (?)`,
        [ids]
    );
    return result;
};

const deleteMini = async (id) => {
    const [results] = await db.query(
        "DELETE FROM miniatures WHERE id = ?",
        [id]
    );
    return results;
};

const updateMini = async ({
                              id,
                              userId,
                              game,
                              title,
                              pieces,
                              assembled,
                              colored,
                              minicondi,
                              price,
                              isAuction,
                              image,
                              description,
                              includesCards
                          }) => {
    const sql = `
        UPDATE miniatures
        SET 
            userId = ?, 
            game = ?, 
            title = ?, 
            pieces = ?, 
            assembled = ?, 
            colored = ?, 
            minicondi = ?, 
            price = ?, 
            isAuction = ?, 
            image = ?, 
            description = ?, 
            includesCards = ?
        WHERE id = ?
    `;

    const values = [
        userId,
        game,
        title,
        pieces,
        assembled,
        colored,
        minicondi,
        price,
        isAuction,
        image,
        description,
        includesCards ?? false,
        id
    ];

    const [result] = await db.query(sql, values);
    return result;
};

const deleteImagesForMini = async (miniatureId) => {
    const sql = `
        DELETE FROM miniature_images
        WHERE miniature_id = ?
    `;
    const [result] = await db.query(sql, [miniatureId]);
    return result;
};

module.exports = {
    getMinis,
    addMinis,
    addImage,
    getMini,
    getMinisByGame,
    PlaceBid,
    markMinisAsBought,
    deleteMini,
    updateMini,
    deleteImagesForMini,
}

const {resolve} = require("node:dns");
const db = require("../services/database").config;
const backendUrl = process.env.BACKEND_URL;

const getMinis = (userId) =>
    new Promise((resolve, reject) => {
        db.query("SELECT * FROM miniatures WHERE userId = ? AND isBought != 1", [userId], async (err, miniatures) => {
            if (err) return reject(err);

            const promises = miniatures.map(mini => {
                return new Promise((res, rej) => {
                    db.query("SELECT * FROM miniature_images WHERE miniature_id = ?", [mini.id], async (err2, images) => {
                        if (err2) return rej(err2);

                        const publicImages = images.map(img => ({
                            ...img,
                            url: `${backendUrl}/${img.path}`
                        }));

                        // Fetch bid count (number of bids)
                        const bidCount = await new Promise((resolveCount, rejectCount) => {
                            db.query("SELECT COUNT(*) as totalBids FROM bidding WHERE miniatureId = ?", [mini.id], (err3, result1) => {
                                if (err3) return rejectCount(err3);
                                resolveCount(result1[0].totalBids || 0);
                            });
                        });

                        // Fetch request count
                        const requestCount = await new Promise((resolveCount, rejectCount) => {
                            db.query("SELECT COUNT(*) as totalRequests FROM requests WHERE miniatureId = ?", [mini.id], (err4, result2) => {
                                if (err4) return rejectCount(err4);
                                resolveCount(result2[0].totalRequests || 0);
                            });
                        });

                        res({
                            ...mini,
                            images: publicImages,
                            bidCount: bidCount,       // <-- now correct
                            requestCount: requestCount
                        });
                    });
                });
            });

            try {
                const minisWithData = await Promise.all(promises);
                resolve({ minis: minisWithData });
            } catch (e) {
                reject(e);
            }
        });
    });

// First we define what values are to be expected within this query

const addMinis = async ({ userId, game, title, pieces, assembled, colored, minicondi, price, isAuction, image, description, includesCards }) => {
    return new Promise((resolve, reject) => {
        const expirationDate = new Date();
        expirationDate.setDate(expirationDate.getDate() + 30);  // ✅ adds 7 days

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
            price,   // currentPrice
            expirationDate  // ✅ our new expiration logic
        ];

        db.query(sql, values, (err, result) => {
            if (err) return reject(err);
            resolve({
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
            });
        });
    });
};

const addImage = async ({ miniatureId, filename, path }) => {
    return new Promise((resolve, reject) => {
        const sql = `
      INSERT INTO miniature_images (miniature_id, filename, path)
      VALUES (?, ?, ?)
    `;
        db.query(sql, [miniatureId, filename, path], (err, result) => {
            if (err) return reject(err);
            resolve(result.insertId);
        });
    });
};


const getMini = (id) =>
    new Promise((resolve, reject) => {
        db.query("SELECT * FROM miniatures WHERE id = ?", [id], async (err, results) => {
            if (err) return reject(err);
            if (results.length === 0) return resolve(null);  // no mini found

            const mini = results[0];

            db.query("SELECT * FROM miniature_images WHERE miniature_id = ?", [mini.id], (err2, images) => {
                if (err2) return reject(err2);

                const publicImages = images.map(img => ({
                    ...img,
                    url: `${backendUrl}/${img.path}`
                }));

                resolve({ ...mini, images: publicImages });
            });
        });
    });

const getMinisByGame = (gameId) =>
    new Promise((resolve, reject) => {
        const backendUrl = process.env.BACKEND_URL;
        //const backendUrl = 'http://localhost:3000'; // This is for working on the local branch

        const sql = `
            SELECT * FROM miniatures 
            WHERE game = ? 
            AND isBought = 0 
            AND (expirationDate IS NULL OR expirationDate > NOW())
        `;

        db.query(sql, [gameId], async (err, miniatures) => {
            if (err) return reject(err);

            const promises = miniatures.map(mini => {
                return new Promise((res, rej) => {
                    db.query("SELECT * FROM miniature_images WHERE miniature_id = ?", [mini.id], (err2, images) => {
                        if (err2) return rej(err2);

                        // Convert image paths to public URLs
                        const publicImages = images.map(img => ({
                            ...img,
                            url: `${backendUrl}/${img.path}`
                        }));

                        res({ ...mini, images: publicImages });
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

const PlaceBid = (id, newPrice) =>
    new Promise((resolve, reject) => {
        db.query(
            "UPDATE miniatures SET currentPrice = ? WHERE id = ?",
            [newPrice, id],
            (err, results) => err ? reject(err) : resolve(results)
        );
    });




const markMinisAsBought = async (ids) => {
    return new Promise((resolve, reject) => {
        const sql = `UPDATE miniatures SET isBought = 1 WHERE id IN (?)`;
        db.query(sql, [ids], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

const deleteMini = (id) => {
    return new Promise((resolve, reject) => {
        db.query("DELETE FROM miniatures WHERE id = ?", [id], (err, results) => {
            if (err) {
                reject(err);
            } else {
                resolve(results);
            }
        });
    });
};

const updateMini = async ({ id, userId, game, title, pieces, assembled, colored, minicondi, price, isAuction, image, description, includesCards }) => {
    return new Promise((resolve, reject) => {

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
            id // 🔥 important: the miniature's id!
        ];

        db.query(sql, values, (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

const deleteImagesForMini = async (miniatureId) => {
    return new Promise((resolve, reject) => {
        const sql = `
            DELETE FROM miniature_images
            WHERE miniature_id = ?
        `;
        db.query(sql, [miniatureId], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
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

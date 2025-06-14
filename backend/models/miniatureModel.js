const {resolve} = require("node:dns");
const db = require("../services/database").config;

const getMinis = (userId) =>
    new Promise((resolve, reject) => {
        db.query("SELECT * FROM miniatures WHERE userId = ?", [userId], async (err, miniatures) => {
            if (err) return reject(err);

            const promises = miniatures.map(mini => {
                return new Promise((res, rej) => {
                    // Get images
                    db.query("SELECT * FROM miniature_images WHERE miniature_id = ?", [mini.id], (err2, images) => {
                        if (err2) return rej(err2);

                        const publicImages = images.map(img => ({
                            ...img,
                            url: `http://localhost:3000/${img.path}`
                        }));

                        // After images, fetch request and bidding count:
                        db.query("SELECT COUNT(*) AS requestCount FROM requests WHERE miniatureId = ?", [mini.id], (err3, requestResult) => {
                            if (err3) return rej(err3);

                            db.query("SELECT COUNT(*) AS bidCount FROM bidding WHERE miniatureId = ?", [mini.id], (err4, bidResult) => {
                                if (err4) return rej(err4);

                                res({
                                    ...mini,
                                    images: publicImages,
                                    requestCount: requestResult[0].requestCount,
                                    bidCount: bidResult[0].bidCount
                                });
                            });
                        });
                    });
                });
            });

            try {
                const minisWithImages = await Promise.all(promises);
                resolve({ minis: minisWithImages });
            } catch (e) {
                reject(e);
            }
        });
    });

// First we define what values are to be expected within this query

const addMinis = async ({ userId, game, title, pieces, assembled, colored, minicondi, price, isAuction, image, description, includesCards }) => {
    return new Promise((resolve, reject) => {
        const sql = `
      INSERT INTO miniatures (userId, game, title, pieces, assembled, colored, minicondi, price, isAuction, image, description, includesCards)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
        const values = [userId, game, title, pieces, assembled, colored, minicondi, price, isAuction, image, description, includesCards];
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
                includesCards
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
        db.query("SELECT * FROM miniatures WHERE id = ?", [id], (err, results) =>
            err ? reject(err) : resolve(results),
        );
    });

const getMinisByGame = (gameId) =>
    new Promise((resolve, reject) => {
        db.query("SELECT * FROM miniatures WHERE game = ? AND isBought = 0", [gameId], async (err, miniatures) => {
            if (err) return reject(err);

            const promises = miniatures.map(mini => {
                return new Promise((res, rej) => {
                    db.query("SELECT * FROM miniature_images WHERE miniature_id = ?", [mini.id], (err2, images) => {
                        if (err2) return rej(err2);

                        // Convert image paths to public URLs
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


module.exports = {
    getMinis,
    addMinis,
    addImage,
    getMini,
    getMinisByGame,
    PlaceBid,
    markMinisAsBought,
}

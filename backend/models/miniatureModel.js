const {resolve} = require("node:dns");
const db = require("../services/database").config;

const getMinis = () =>
    new Promise((resolve, reject) => {
        db.query("SELECT * FROM miniatures", (err, results) =>
            err ? reject(err) : resolve(results),
        );
    });


// First we define what values are to be expected within this query

const addMinis = async ({ userId, game, title, pieces, assembled, colored, minicondi, price, isAuction, image, description }) => {
    return new Promise((resolve, reject) => {
        const sql = `
      INSERT INTO miniatures (userId, game, title, pieces, assembled, colored, minicondi, price, isAuction, image, description)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
        const values = [userId, game, title, pieces, assembled, colored, minicondi, price, isAuction, image, description];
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
                description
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


module.exports = {
    getMinis,
    addMinis,
    addImage
}

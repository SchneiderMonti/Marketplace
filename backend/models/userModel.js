const {resolve} = require("node:dns");
const db = require("../services/database");
const bcrypt = require("bcrypt");
const {reject} = require("bcrypt/promises");

const getUsers = async () => {
    try {
        const [results] = await db.query("SELECT * FROM users");
        return results;
    } catch (err) {
        throw err;
    }
};

// First we define what values are to be expected within this query
const registerUser = async ({ name, surname, username, email, password }) => {
    const hash = await bcrypt.hash(password, 10);

    const sql = `
        INSERT INTO users
            (name, surname, username, email, password)
        VALUES (?, ?, ?, ?, ?)
    `;
    const values = [name, surname, username, email, hash];

    try {
        const [result] = await db.query(sql, values);
        return {
            user_id: result.insertId,
            name,
            surname,
            username,
            email,
            password,
        };
    } catch (err) {
        throw err;
    }
};


const updateUser = async ({ id, name, surname, username, email, password }) => {
    const hash = await bcrypt.hash(password, 10);

    const sql = `
        UPDATE users
        SET name = ?, surname = ?, username = ?, email = ?, password = ?
        WHERE id = ?
    `;
    const values = [name, surname, username, email, hash, id];

    try {
        const [result] = await db.query(sql, values);
        return { id, name, surname, username, email };

    } catch (err) {
        throw err;
    }
};
const deleteUser = async (id) => {
    const sql = "DELETE FROM users WHERE id = ?";
    try {
        const [result] = await db.query(sql, [id]);
        return result;
    } catch (err) {
        throw err;
    }
};

module.exports = {
    getUsers,
    registerUser,
    updateUser,
    deleteUser,
}
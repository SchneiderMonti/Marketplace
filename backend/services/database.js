require('dotenv').config();
const mysql = require('mysql2');

// Create a connection pool
// Allows for when one database connection breaks to use another
const pool = mysql.createPool({
    host: "atp.fhstp.ac.at",
    port: 8007,
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: "cc241026",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Confirm connection (for startup log only)
pool.getConnection((err, connection) => {
    if (err) {
        console.error('Database connection failed:', err.message);
    } else {
        console.log('Connected to database!');
        connection.release(); // release the initial test connection
    }
});


module.exports = pool.promise();
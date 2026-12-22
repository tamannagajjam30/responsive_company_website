
require('dotenv').config();

const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: process.env.DB_PASSWORD,
    database: 'nailtheory_db',
    port: 3306,
    ssl: false,
    allowPublicKeyRetrieval: true
});

db.connect((err) => {
    if (err) {
        console.error('Database connection failed:', err.message);
        return;
    }

    console.log('NailTheory database connected successfully!');
});

module.exports = db;

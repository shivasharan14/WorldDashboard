const mysql = require('mysql2');
require('dotenv').config()

const connection = mysql.createConnection({
    host: process.env.HOST_DB,
    user: process.env.USER_DB,
    password: process.env.PASSWORD,
    database: process.env.NAME_DB
});

connection.connect((err) => {
    if (err) {
        console.log('Connection Failed:', err.message);
        return;
    }
    console.log('MySQL Connected Successfully');
});

module.exports = connection;
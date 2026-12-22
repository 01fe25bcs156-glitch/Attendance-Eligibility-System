require('dotenv').config();

var express = require('express');
var mysql = require('mysql2');
var bodyParser = require('body-parser');

// NEW: Import required modules
const fs = require('fs');
const path = require('path');

var calculateAttendance = require('./attendance');

var app = express();

var urlencodedParser = bodyParser.urlencoded({
    extended: true
});

const PORT = Number(process.env.PORT || 9000);

var con = mysql.createPool({
    host: process.env.MYSQLHOST || '127.0.0.1',
    port: Number(process.env.MYSQLPORT || 3306),
    user: process.env.MYSQLUSER || 'root',
    password: process.env.MYSQLPASSWORD,
    database: process.env.MYSQLDATABASE || 'AttendanceDB',

    ssl: process.env.RAILWAY_ENVIRONMENT
        ? {
            ca: fs.readFileSync(path.join(__dirname, 'ca.pem')),
            rejectUnauthorized: true
          }
        : undefined,

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

con.query('SELECT 1', function(err) {
    if (err) {
        console.error('MySQL connection failed:', err.message);
        process.exit(1);
    }

    console.log('Connected to MySQL');

    app.listen(PORT, '0.0.0.0', function() {
        console.log(`Server running on port ${PORT}`);
    });
});
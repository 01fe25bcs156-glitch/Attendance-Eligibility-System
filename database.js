
const fs = require('fs');
const path = require('path');

require('dotenv').config();

var mysql = require('mysql2');

// MYSQL CONNECTION
var con = mysql.createConnection({
    host: process.env.MYSQLHOST || "127.0.0.1",
    port: Number(process.env.MYSQLPORT || 3306),
    user: process.env.MYSQLUSER || "root",
    password: process.env.MYSQLPASSWORD,
    database: process.env.MYSQLDATABASE || "AttendanceDB",

   ssl: process.env.RAILWAY_ENVIRONMENT
    ? {
        ca: fs.readFileSync(path.join(__dirname, 'ca.pem')),
        rejectUnauthorized: true
      }
    : undefined,
});

// CONNECT TO MYSQL
con.connect(function(err) {

    if (err) {
        console.error("Connection failed:", err.message);
        process.exit(1);
    }

    console.log("Connected to MySQL");

    // CREATE ATTENDANCE TABLE
    var sql = `
        CREATE TABLE IF NOT EXISTS Attendance (
            roll INT PRIMARY KEY,
            name VARCHAR(50) NOT NULL,
            subject VARCHAR(50) NOT NULL,
            total_classes INT NOT NULL,
            attended_classes INT NOT NULL,
            percentage DECIMAL(5,2) NOT NULL,
            eligibility VARCHAR(30) NOT NULL,
            additional_classes INT NOT NULL
        )
    `;

    con.query(sql, function(err) {

        if (err) {
            console.error("Table creation failed:", err.message);
            con.end();
            process.exitCode = 1;
            return;
        }

        console.log("Attendance table created successfully");

        con.end();
    });
});

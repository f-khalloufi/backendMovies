const mysql = require("mysql2") 

const connection = mysql.createConnection({
  host: "127.0.0.1", 
  port: 3306,
  user: "root",
  password: "root",   
  database: "moviesdb"
})

connection.connect((err) => {
  if (err) {
    console.error(" Database connection failed:", err)
    return
  }
  console.log(" Connected to MySQL Database")
})

module.exports = connection

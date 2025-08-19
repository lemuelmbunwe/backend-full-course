import mysql from 'mysql2'
import sqllite from 'sqlite3'

 const db = mysql.createConnection({
  host : 'localhost',
  user: 'root',
  password: '',
  database: 'new_db'
 })

 db.connect( (err)=>{
  if(err){
    console.error("Error connecting to database", err)
    return
  }
  console.log("successful connection to database");
 })

//Execute SQL statements from strings
// db.exec(`
//      CREATE TABLE IF NOT EXISTS user (
//    id INTEGER PRIMARY KEY AUTOINCREMENT,
//    username TEXT,
//    password TEXT     
//      )
//     `)

// db.exec(`
//     CREATE TABLE IF NOT EXISTS todos (
//     id INTEGER PRIMARY KEY,
//     user_id INTEGER,
//     task TEXT,
//     completed BOOLEAN DEFAULT 0,
//     FOREIGN KEY(user_id) REFERENCES user(id)
//     )`)

    export default db

    //changed table name from users to user. This was done inorder to do th test for sign up due to the unique constraint that caused issues. Now the user table will be created again
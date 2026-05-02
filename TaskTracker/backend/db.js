const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root@123', // change this
  database: 'task_tracker'
});

db.connect(err => {
  if (err) console.log(err);
  else console.log('MySQL Connected');
});

module.exports = db;
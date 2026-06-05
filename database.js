const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "testdb",
  "root",
  "Root@123",
  {
    host: "localhost",
    dialect: "mysql",
  }
);

(async () => {
  try {
    await sequelize.authenticate();
    console.log("Database Connected Successfully");
  } catch (error) {
    console.log(error);
  }
})();

module.exports = sequelize;

// const mysql = require("mysql2");

// const connection = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "Root@123",
//   database: "student_db"
// });

// connection.connect((err) => {
//   if (err) {
//     console.log("DB Error:", err);
//   } else {
//     console.log("Database Connected");
//   }
// });

// module.exports = connection;
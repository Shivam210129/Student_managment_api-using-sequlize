const express = require("express");
const app = express();
const db=require("./database");

const studentRoutes = require("./routes/studentRoutes");
const studentModel=require("./models/students");

app.use(express.json());

app.use(studentRoutes);
db.sync({force:true}).then(() => {
  app.listen(3000, (err) => {
    console.log("Server is running");
  });
}).catch((err) => {
  console.log(err);
});
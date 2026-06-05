const connection = require("../database");
const Students = require("../models/students");


exports.addStudent = async(req, res) => {
  try{
    const { name, email, age } = req.body;
    const student= await Students.create({
      name:name,
      email:email,
      age:age
    })
    res.status(201).send(`student  with name: ${name} added successfully`)

  }
  catch(err){
    res.status(500).send("Error adding student")
  }

  

}
//   const sql =
//     "INSERT INTO students(name,email,age) VALUES(?,?,?)";

//   connection.query(
//     sql,
//     [name, email, age],
//     (err, result) => {
//       if (err) {
//         return res.status(500).json(err);
//       }

//       console.log("INSERT:", result);

//       res.status(201).json({
//         message: "Student Added",
//         id: result.insertId
//       });
//     }
//   );
// };

// GET ALL
exports.getStudents = (req, res) => {
  connection.query(
    "SELECT * FROM students",
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.status(200).json(result);
    }
  );
};

// GET BY ID
exports.getStudentById = (req, res) => {
  const { id } = req.params;

  connection.query(
    "SELECT * FROM students WHERE id=?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "Student not found"
        });
      }

      res.status(200).json(result[0]);
    }
  );
};

// UPDATE
exports.updateStudent = async(req, res) => {
  
  try{
    const { id } = req.params;
    const { name, email, age } = req.body;
    const student = await Students.findByPk(id);
    if(!student){
      res.status(404).send("Student not found");

  }
  student.name=name;
  await student.save();
  res.status(200).send(`student with name: ${name} updated successfully`  )

}
  catch(err){
    res.status(500).send("Error updating student")

  }

  // const sql =
  //   "UPDATE students SET name=?, email=?, age=? WHERE id=?";

  // connection.query(
  //   sql,
  //   [name, email, age, id],
  //   (err, result) => {
  //     if (err) {
  //       return res.status(500).json(err);
  //     }

  //     if (result.affectedRows === 0) {
  //       return res.status(404).json({
  //         message: "Student not found"
  //       });
  //     }

  //     console.log("UPDATE:", result);

  //     res.json({
  //       message: "Student Updated"
  //     });
  //   }
  // );
};

// DELETE
exports.deleteStudent = async(req, res) => {
  

  try{
    const { id } = req.params;
    const student=await students.destroy({
      where:{
        id:id
      }
    })
    if(!student){
      res.status(404).send("Student not found");
    }
    res.status(200).send("Student Deleted")
  }
  catch(err){
    res.status(500).send("Error deleting student")

  }
  };


  // connection.query(
  //   "DELETE FROM students WHERE id=?",
  //   [id],
  //   (err, result) => {
  //     if (err) {
  //       return res.status(500).json(err);
  //     }

  //     if (result.affectedRows === 0) {
  //       return res.status(404).json({
  //         message: "Student not found"
  //       });
  //     }

  //     console.log("DELETE:", result);

  //     res.json({
  //       message: "Student Deleted"
  //     });
  //   }
  // );

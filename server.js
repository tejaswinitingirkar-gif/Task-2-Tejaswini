const express = require("express");

const app = express();

app.use(express.json());

let students = [
  {
    id: 1,
    name: "Tejaswini"
  }
];

app.get("/students", (req, res) => {
  res.status(200).json(students);
});

app.post("/students", (req, res) => {

  const { name } = req.body;

  if (!name) {
    return res.status(400).json({
      error: "Name is required"
    });
  }

  const newStudent = {
    id: students.length + 1,
    name
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student Added",
    student: newStudent
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
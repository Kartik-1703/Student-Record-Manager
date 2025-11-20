const express = require("express");
const app = express();
app.use(express.json());

let students = [{ id: 1, name: "Amit", marks: 85 }];

app.get("/students", (req, res) => res.json(students));

app.post("/students", (req, res) => {
  const newStu = { id: students.length + 1, ...req.body };
  students.push(newStu);
  res.json(newStu);
});

app.get("/students/:id", (req, res) => {
  const s = students.find(x => x.id == req.params.id);
  res.json(s || {});
});

app.listen(3000);
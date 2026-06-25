const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

const StudentSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
    course: String
});

const Student = mongoose.model("Student", StudentSchema);

// Add Student
app.post("/students", async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.send("Student Added");
});

// View All Students
app.get("/students", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// Update Student
app.put("/students/:name", async (req, res) => {
    await Student.updateOne(
        { name: req.params.name },
        req.body
    );
    res.send("Student Updated");
});

// Delete Student
app.delete("/students/:name", async (req, res) => {
    const result=await Student.deleteMany({
        name: req.params.name
    });
    res.send(result);
});
app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});
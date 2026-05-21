const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.use((req, res, next) => {
    console.log(`[LOG] ${req.method} request received at ${req.url}`);
    next();
});

let students = [
    { id: 1, name: "Alice Smith", age: 20, course: "Computer Science" },
    { id: 2, name: "Bob Jones", age: 22, course: "Data Science" }
];

app.get('/students', (req, res) => {
    res.status(200).json(students);
});

app.post('/students', (req, res) => {
    const { name, age, course } = req.body;

    if (!name || !age || !course) {
        return res.status(400).json({ message: "Please provide name, age, and course" });
    }

    const newStudent = {
        id: students.length > 0 ? students[students.length - 1].id + 1 : 1,
        name,
        age,
        course
    };

    students.push(newStudent);
    res.status(201).json({ message: "Student added successfully", student: newStudent });
});

app.put('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const { name, age, course } = req.body;

    const studentIndex = students.findIndex(s => s.id === studentId);

    if (studentIndex === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    if (name) students[studentIndex].name = name;
    if (age) students[studentIndex].age = age;
    if (course) students[studentIndex].course = course;

    res.status(200).json({ message: "Student updated successfully", student: students[studentIndex] });
});

app.delete('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const studentIndex = students.findIndex(s => s.id === studentId);

    if (studentIndex === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    const deletedStudent = students.splice(studentIndex, 1);
    res.status(200).json({ message: "Student deleted successfully", student: deletedStudent[0] });
});

app.listen(PORT, () => {
    console.log(`Server is running successfully on port ${PORT}`);
});
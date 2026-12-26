
const express = require("express");
const router = express.Router();

let students = [
    {
        id: 1,
        name: "Abebe Kebede",
        email: "abebe@gmail.com",
        department: "Software Engineering",
        year: 3
    },
    {
        id: 2,
        name: "Hana Bekele",
        email: "hana@gmail.com",
        department: "Computer Science",
        year: 2
    }
];

router.post("/", (req, res) => {
    const { name, email, department, year } = req.body;

    if (!name || !email || !department || year === undefined) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        email,
        department,
        year
    };

    students.push(newStudent);

    res.status(201).json({
        success: true,
        message: "Student created successfully",
        data: newStudent
    });
});


router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        count: students.length,
        data: students
    });
});

router.get("/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    res.status(200).json({
        success: true,
        data: student
    });
});


router.put("/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    const { name, email, department, year } = req.body;

    if (!name || !email || !department || year === undefined) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    student.name = name;
    student.email = email;
    student.department = department;
    student.year = year;

    res.status(200).json({
        success: true,
        message: "Student updated successfully",
        data: student
    });
});

router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    const studentIndex = students.findIndex(s => s.id === id);

    if (studentIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(studentIndex, 1)[0];

    res.status(200).json({
        success: true,
        message: "Student deleted successfully",
        data: deletedStudent
    });
});

module.exports = router;
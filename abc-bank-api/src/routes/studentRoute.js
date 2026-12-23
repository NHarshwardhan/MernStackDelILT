const express = require("express");

const router = express.Router();

const {
    createCourse,
    getAllCourses,
    createStudent,
    getAllStudents,
    getStudentDetails
} = require("../controllers/studentController");


// Course routes
router.post("/courses", createCourse);
router.get("/courses", getAllCourses);


// Student routes
router.post("/students", createStudent);
router.get("/students", getAllStudents);

// Keep this specific route before any generic /students/:id route
router.get("/students/:id/details", getStudentDetails);

module.exports = router;
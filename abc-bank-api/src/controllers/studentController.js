const Student = require("../models/Student");
const Course = require("../models/Course");

// ===================================
// CREATE COURSE
// ===================================

const createCourse = async (req, res) => {

    try {

        const { courseName, duration, fees } = req.body;

        const course = await Course.create({
            courseName,
            duration,
            fees
        });

        res.status(201).json({
            message: "Course created successfully",
            data: course
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// ===================================
// GET ALL COURSES
// ===================================

const getAllCourses = async (req, res) => {

    try {

        const courses = await Course.find();

        res.status(200).json({
            count: courses.length,
            data: courses
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// ===================================
// CREATE STUDENT WITH COURSE REFERENCE
// ===================================

const createStudent = async (req, res) => {

    try {

        const { name, email, age, courseId } = req.body;

        // Check whether course exists
        const course = await Course.findById(courseId);

        if (!course) {

            return res.status(404).json({
                message: "Course not found"
            });

        }

        // Save only the course ObjectId
        const student = await Student.create({
            name,
            email,
            age,
            course: course._id
        });

        res.status(201).json({
            message: "Student created successfully",
            data: student
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// ===================================
// GET ALL STUDENTS
// ===================================

const getAllStudents = async (req, res) => {

    try {

        const students = await Student.find();

        res.status(200).json({
            count: students.length,
            data: students
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};


// ===================================
// GET STUDENT WITH COURSE DETAILS
// ===================================

const getStudentDetails = async (req, res) => {

    try {

        const student = await Student
            .findById(req.params.id)
            .populate("course");

        if (!student) {

            return res.status(404).json({
                message: "Student not found"
            });

        }

        res.status(200).json({
            message: "Student details fetched successfully",
            data: student
        });

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

};


// ===================================
// EXPORT FUNCTIONS
// ===================================

module.exports = {
    createCourse,
    getAllCourses,
    createStudent,
    getAllStudents,
    getStudentDetails
};
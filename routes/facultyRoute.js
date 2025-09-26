const express = require("express");
const router = express.Router();
const { registerFaculty, 
    loginFaculty, 
    getStudentsByDepartment, 
    getAllFaculty,
    getFacultyById,
    getFacultyProfile,
    editFacultyProfile  } = require("../controllers/facultyController");

// Test Route

// Register Faculty
router.post("/signup", registerFaculty);

// Login Faculty
router.post("/login", loginFaculty);

// Fetch all students from faculty's department
router.get("/:facultyId/students", getStudentsByDepartment);

// ✅ Get list of all faculties
router.get("/list", getAllFaculty);

// ✅ Get faculty details by ID
router.get("/details/:id", getFacultyById);

// ✅ Get profile of logged-in faculty
router.post("/profile", getFacultyProfile); // POST with email or token

// ✅ Edit profile of logged-in faculty
router.put("/profile/edit", editFacultyProfile); // PUT with email or token + updates

module.exports = router;

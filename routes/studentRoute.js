const express = require("express");
const router = express.Router();
const { registerStudent, loginStudent, getStudentDashboard, getStudentProfile, editStudentProfile } = require("../controllers/studentController");

// Test route
router.get("/test", (req, res) => {
    res.send("Student route is working ✅");
});

// Register Student
router.post("/signup", registerStudent);

// Login Student
router.post("/login", loginStudent);

// ✅ Student dashboard
router.post("/dashboard", getStudentDashboard); // POST with email or token

// ✅ Get student profile
router.post("/profile", getStudentProfile); // POST with email or token

// ✅ Edit student profile
router.put("/profile/edit", editStudentProfile); // PUT with email or token + updates

registerStudent, 
    loginStudent,
    getStudentDashboard,
    getStudentProfile,
    editStudentProfile

module.exports = router;
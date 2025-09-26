const Student = require("../models/Student");
const bcrypt = require("bcrypt");

// Register Student
const registerStudent = async (req, res) => {
    try {
        const { name, year, contact, email, gender, aadharNo, password, department } = req.body;

        if (!name || !year || !contact || !email || !gender || !aadharNo || !password || !department) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Check if student already exists by email or aadhar
        const existingStudent = await Student.findOne({ $or: [{ email }, { aadharNo }] });
        if (existingStudent) {
            return res.status(400).json({ message: "Student already registered with this Email or Aadhar No" });
        }

        const newStudent = new Student({
            name,
            year,
            contact,
            email,
            gender,
            aadharNo,
            password,   // 🔔 storing as plain text (like admin & faculty)
            department
        });

        await newStudent.save();
        res.status(201).json({ message: "Student registered successfully", student: newStudent });

    } catch (error) {
        res.status(500).json({ message: "Error registering student", error: error.message });
    }
};

// Login Student
const loginStudent = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const student = await Student.findOne({ email });
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        // check password (plain text check)
        if (student.password !== password) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        res.status(200).json({ message: "Login successful", student });

    } catch (error) {
        res.status(500).json({ message: "Error logging in student", error: error.message });
    }
};


// Student Dashboard (example: return basic info + department stats)
const getStudentDashboard = async (req, res) => {
    try {
        const { email } = req.body; // or req.user.email if using JWT
        const student = await Student.findOne({ email }).select("-password");
        if (!student) return res.status(404).json({ message: "Student not found" });

        // Example dashboard info
        const dashboardData = {
            name: student.name,
            year: student.year,
            department: student.department,
            totalCourses: 5, // dummy data
            notifications: 2 // dummy data
        };

        res.status(200).json({
            message: "Student dashboard fetched successfully",
            dashboard: dashboardData
        });
    } catch (error) {
        res.status(500).json({ message: "Error fetching dashboard", error: error.message });
    }
};

// Get student profile
const getStudentProfile = async (req, res) => {
    try {
        const { email } = req.body; // or req.user.email
        const student = await Student.findOne({ email }).select("-password");
        if (!student) return res.status(404).json({ message: "Student not found" });

        res.status(200).json({
            message: "Student profile fetched successfully",
            student
        });
    } catch (error) {
        res.status(500).json({ message: "Error fetching profile", error: error.message });
    }
};

// Edit student profile
const editStudentProfile = async (req, res) => {
    try {
        const { email } = req.body; // logged-in student identifier
        const updates = req.body;   // new data to update

        // If password is updated, hash it
        if (updates.password) {
            updates.password = await bcrypt.hash(updates.password, 10);
        }

        const updatedStudent = await Student.findOneAndUpdate(
            { email },
            { $set: updates },
            { new: true, runValidators: true }
        ).select("-password");

        if (!updatedStudent) return res.status(404).json({ message: "Student not found" });

        res.status(200).json({
            message: "Student profile updated successfully",
            student: updatedStudent
        });
    } catch (error) {
        res.status(500).json({ message: "Error updating profile", error: error.message });
    }
};

module.exports = { 
    registerStudent, 
    loginStudent, 
    getStudentDashboard,
    getStudentProfile,
    editStudentProfile
};
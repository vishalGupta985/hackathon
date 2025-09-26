const Faculty = require("../models/Faculty");
const Student = require("../models/Student");

const bcrypt = require('bcrypt');

// Faculty Registration
const registerFaculty = async (req, res) => {
    try {
        const {name, email, department, contact, password } = req.body;

        if (!name || !email || !department || !contact || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // check if faculty already exists
        const existingFaculty = await Faculty.findOne({ email });
        if (existingFaculty) {
            return res.status(400).json({ message: "Faculty already registered with this email" });
        }

        const newFaculty = new Faculty({
            name,
            email,
            department,
            contact,
            password  // 🔔 currently storing as plain text (like admin)
        });

        await newFaculty.save();
        res.status(201).json({ message: "Faculty registered successfully", faculty: newFaculty });

    } catch (error) {
        res.status(500).json({ message: "Error registering faculty", error: error.message });
    }
};

// Faculty Login
const loginFaculty = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "FacultyId and password are required" });
        }

        const faculty = await Faculty.findOne({ email });
        if (!faculty) {
            return res.status(404).json({ message: "Faculty not found" });
        }

        // check password (plain text check like admin)
        if (faculty.password !== password) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        res.status(200).json({ message: "Login successful", faculty });

    } catch (error) {
        res.status(500).json({ message: "Error logging in faculty", error: error.message });
    }
};


const getStudentsByDepartment = async (req, res) => {
    try {
        const { facultyId } = req.params;

        // find faculty by ID
        console.log(facultyId);
        const faculty = await Faculty.findOne({ email: facultyId });
        if (!faculty) {
            return res.status(404).json({ message: "Faculty not found" });
        }

        // find students with same department
        const students = await Student.find({ department: faculty.department });

        res.status(200).json({
            message: `Students from ${faculty.department} department`,
            count: students.length,
            students
        });

    } catch (error) {
        res.status(500).json({ message: "Error fetching students", error: error.message });
    }
};

// Get all faculty members
const getAllFaculty = async (req, res) => {
    try {
        const faculties = await Faculty.find().select("-password"); // exclude password

        res.status(200).json({
            message: "List of all faculty members",
            count: faculties.length,
            faculties
        });
    } catch (error) {
        res.status(500).json({ message: "Error fetching faculty list", error: error.message });
    }
};

// Get faculty by ID
const getFacultyById = async (req, res) => {
    try {
        const { id } = req.params;
        const faculty = await Faculty.findById(id).select("-password"); // exclude password
        if (!faculty) return res.status(404).json({ message: "Faculty not found" });

        res.status(200).json({
            message: "Faculty details fetched successfully",
            faculty
        });
    } catch (error) {
        res.status(500).json({ message: "Error fetching faculty details", error: error.message });
    }
};

// Get profile of logged-in faculty (assume email/id comes from req.body or JWT)
const getFacultyProfile = async (req, res) => {
    try {
        const { email } = req.body; // or req.user.email if using JWT auth

        const faculty = await Faculty.findOne({ email: email }).select("-password");
        console.log(faculty);
        if (!faculty) return res.status(404).json({ message: "Faculty not found" });

        res.status(200).json({
            message: "Faculty profile fetched successfully",
            faculty
        });
    } catch (error) {
        res.status(500).json({ message: "Error fetching profile", error: error.message });
    }
};

// Edit profile of logged-in faculty
const editFacultyProfile = async (req, res) => {
    try {
        const { email } = req.body; // logged-in faculty identifier
        const updates = req.body;   // data to update

        // If password is updated, hash it
        if (updates.password) {
            updates.password = await bcrypt.hash(updates.password, 10);
        }

        const updatedFaculty = await Faculty.findOneAndUpdate(
            { email },
            { $set: updates },
            { new: true, runValidators: true }
        ).select("-password");

        if (!updatedFaculty) return res.status(404).json({ message: "Faculty not found" });

        res.status(200).json({
            message: "Faculty profile updated successfully",
            faculty: updatedFaculty
        });
    } catch (error) {
        res.status(500).json({ message: "Error updating profile", error: error.message });
    }
};

module.exports = { 
    registerFaculty, 
    loginFaculty, 
    getStudentsByDepartment, 
    getAllFaculty,
    getFacultyById,
    getFacultyProfile,
    editFacultyProfile
};

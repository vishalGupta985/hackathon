const express = require("express");
const router = express.Router();
const { 
  registerUniversity, 
  loginUniversity, 
  getAllFaculty, 
  getUniversityProfile,
  editUniversity 
} = require("../controllers/universityController");

// POST /university/register
router.post("/signup", registerUniversity);

// POST /university/login
router.post("/login", loginUniversity);

// Fetch all faculty under a university
router.get("/:aisheCode/faculties", getAllFaculty);

// University profile
router.get("/:aisheCode/profile", getUniversityProfile);

// Edit university profile
router.put("/:aisheCode/edit", editUniversity);

module.exports = router;

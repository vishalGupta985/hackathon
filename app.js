const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/dbConnect");

dotenv.config();
const app = express();

const adminRoutes = require("./routes/adminRoute");
const universityRoutes = require("./routes/university");
const facultyRoutes = require("./routes/facultyRoute");
const studentRoutes = require("./routes/studentRoute");


// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

var corsOptions = {
  origin: 'http://localhost:5173/',
  optionsSuccessStatus: 200 // some legacy browsers (IE11, various SmartTVs) choke on 204
}
 
app.get('/', cors(corsOptions), function (req, res, next) {
  res.json({msg: 'This is CORS-enabled for only example.com.'})
})

// Connect Database
connectDB();

// Routes
app.get("/", (req, res) => {
  res.send("SIH Backend API Running");
});


app.use("/api/admin", adminRoutes);
app.use("/api/university", universityRoutes);
app.use("/api/faculty", facultyRoutes);
app.use("/api/student", studentRoutes);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
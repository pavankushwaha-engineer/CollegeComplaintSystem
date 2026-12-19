const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./db/connectdb.js");
const complaintRoutes = require("./routes/complaintRoutes");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        res.status(500).json({ message: "Database connection failed" });
    }
});

app.use("/api/complaints", complaintRoutes);
app.use("/api/students", studentRoutes);

app.get("/", (req, res) => {
    res.send("College Complaint System Running");
});

const PORT = process.env.PORT || 8000;

if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}
// this is added just now 

module.exports = app;


// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();
// const { connectLocalDB } = require("./db/localConnect");

// const connectDB = require("./db/connectdb.js");
// const complaintRoutes = require("./routes/complaintRoutes");
// const studentRoutes = require("./routes/studentRoutes");

// const app = express();

// app.use(cors());
// app.use(express.json());

// // Complaint routes
// app.use("/api/complaints", complaintRoutes);
// app.use("/api/students", studentRoutes);

// app.get("/", (req, res) => {
//     res.send("College Complaint System Running");
// });

// const PORT = process.env.PORT || 8000;

// const startServer = async () => {
//     try {
//         // Connect to MongoDB Atlas
//         await connectDB();

//         // Connect to Local MongoDB
//         try {
//             await connectLocalDB();
//         } catch (error) {
//             console.log("Local database is not connected");
//         }

//         app.listen(PORT, () => {
//             console.log(`Server running on port ${PORT}`);
//         });

//     } catch (error) {
//         console.log("Atlas database connection failed");
//     }
// };

// startServer();

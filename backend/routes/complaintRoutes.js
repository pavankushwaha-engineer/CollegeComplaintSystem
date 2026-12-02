const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const Complaint = require("../model/complaint.js");


// Submit complaint
router.post("/", authMiddleware, async (req, res) => {
  try {
    const complaint = new Complaint({
      studentName: req.student.studentName,
      rollNumber: req.student.rollNumber,
      category: req.body.category,
      description: req.body.description,
      student: req.student._id,
    });

    await complaint.save();

    res.status(201).json({
      message: "Complaint submitted successfully",
      complaint,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Get logged-in student's complaints
router.get("/my", authMiddleware, async (req, res) => {
  try {
    const complaints = await Complaint.find({
      student: req.student._id,
    });

    res.json(complaints);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Get all complaints
router.get("/", async (req, res) => {
  try {
    const complaints = await Complaint.find();

    res.json(complaints);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Update complaint status
router.put("/:id", async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found",
      });
    }

    res.json({
      message: "Status updated successfully",
      complaint,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Delete complaint
router.delete("/:id", async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndDelete(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found",
      });
    }

    res.json({
      message: "Complaint deleted successfully",
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;


// const express = require("express");
// const router = express.Router();
// const authMiddleware = require("../middleware/authMiddleware");
// const Complaint = require("../model/complaint.js");
// const { localConnection } = require("../db/localConnect");

// const LocalComplaint =
//   localConnection.models.Complaint ||
//   localConnection.model("Complaint", Complaint.schema);


// // Submit complaint
// router.post("/", authMiddleware, async (req, res) => {
//   try {
//     const complaint = new Complaint({
//       studentName: req.student.studentName,
//       rollNumber: req.student.rollNumber,
//       category: req.body.category,
//       description: req.body.description,
//       student: req.student._id,
//     });

//     // Save in Atlas
//     await complaint.save();

//     // Copy to Local MongoDB
//     try {
//       if (localConnection.readyState === 1) {
//         await LocalComplaint.replaceOne(
//           { _id: complaint._id },
//           complaint.toObject(),
//           { upsert: true }
//         );

//         console.log("Complaint copied to Local MongoDB");
//       }
//     } catch (localError) {
//       console.log("Local copy failed:", localError.message);
//     }

//     res.status(201).json({
//       message: "Complaint submitted successfully",
//       complaint,
//     });

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });


// // Get logged-in student's complaints
// router.get("/my", authMiddleware, async (req, res) => {
//   try {
//     const complaints = await Complaint.find({
//       student: req.student._id,
//     });

//     res.json(complaints);

//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });


// // Get all complaints
// router.get("/", async (req, res) => {
//   try {
//     const complaints = await Complaint.find();

//     res.json(complaints);

//   } catch (error) {
//     res.status(500).json({
//       message: "Something went wrong",
//     });
//   }
// });


// // Update complaint status
// router.put("/:id", async (req, res) => {
//   try {
//     const complaint = await Complaint.findByIdAndUpdate(
//       req.params.id,
//       { status: req.body.status },
//       { new: true }
//     );

//     if (!complaint) {
//       return res.status(404).json({
//         message: "Complaint not found",
//       });
//     }

//     // Update Local MongoDB copy
//     try {
//       if (localConnection.readyState === 1) {
//         await LocalComplaint.replaceOne(
//           { _id: complaint._id },
//           complaint.toObject(),
//           { upsert: true }
//         );

//         console.log("Local complaint status updated");
//       }
//     } catch (localError) {
//       console.log("Local update failed:", localError.message);
//     }

//     res.json({
//       message: "Status updated successfully",
//       complaint,
//     });

//   } catch (error) {
//     res.status(500).json({
//       message: "Something went wrong",
//     });
//   }
// });


// // Delete complaint
// router.delete("/:id", async (req, res) => {
//   try {
//     const complaint = await Complaint.findByIdAndDelete(req.params.id);

//     if (!complaint) {
//       return res.status(404).json({
//         message: "Complaint not found",
//       });
//     }

//     // Delete Local MongoDB copy
//     try {
//       if (localConnection.readyState === 1) {
//         await LocalComplaint.deleteOne({ _id: complaint._id });

//         console.log("Local complaint deleted");
//       }
//     } catch (localError) {
//       console.log("Local delete failed:", localError.message);
//     }

//     res.json({
//       message: "Complaint deleted successfully",
//     });

//   } catch (error) {
//     res.status(500).json({
//       message: "Something went wrong",
//     });
//   }
// });

// module.exports = router;
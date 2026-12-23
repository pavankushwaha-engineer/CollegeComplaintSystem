const Student = require("../model/student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// Student Registration
const registerStudent = async (req, res) => {
  try {
    const { studentName, rollNumber, email, password } = req.body;

    const existingStudent = await Student.findOne({
      $or: [{ email }, { rollNumber }],
    });

    if (existingStudent) {
      return res.status(400).json({
        message: "Student already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const student = new Student({
      studentName,
      rollNumber,
      email,
      password: hashedPassword,
    });

    await student.save();

    const token = jwt.sign(
      { id: student._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(201).json({
      message: "Registration successful",
      token,
      student: {
        id: student._id,
        studentName: student.studentName,
        email: student.email,
        rollNumber: student.rollNumber,
      },
    });

  }  catch (error) {
    console.log("REGISTER ERROR:", error);

    res.status(500).json({
        message: error.message,
    });
}
};

// Student Registration
// const registerStudent = async (req, res) => {
//   try {
//     const { studentName, rollNumber, email, password } = req.body;

//     const existingStudent = await Student.findOne({
//       $or: [{ email }, { rollNumber }],
//     });

//     if (existingStudent) {
//       return res.status(400).json({
//         message: "Student already registered",
//       });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const student = new Student({
//       studentName,
//       rollNumber,
//       email,
//       password: hashedPassword,
//     });

//     await student.save();
//     console.log("Student saved:", student);
// console.log("Collection:", Student.collection.name);

//     res.status(201).json({
//       message: "Registration successful",
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: "Registration failed",
//     });
//   }
// };





// Student Login

const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await Student.findOne({ email });

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    const isMatch = await bcrypt.compare(password, student.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      { id: student._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      student: {
        id: student._id,
        studentName: student.studentName,
        email: student.email,
        rollNumber: student.rollNumber,
      },
    });

  } catch(error){
    console.log("REGISTER ERROR:", error);
    res.status(500).json({message:error.message});
}
};

module.exports = { registerStudent,loginStudent };
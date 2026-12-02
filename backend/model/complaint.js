const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({
    studentName: {
        type: String,
        required: true
    },

    rollNumber: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    status: {
        type: String,
        default: "Pending"
    },

    student: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Student",
  required: false
},

}, { timestamps: true });

const Complaint = mongoose.model("Complaint", complaintSchema);

module.exports = Complaint;
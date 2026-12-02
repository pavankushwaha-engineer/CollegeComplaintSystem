const mongoose = require("mongoose");

const localConnection = mongoose.createConnection();

const connectLocalDB = async () => {
  try {
    await localConnection.openUri(
      "mongodb://127.0.0.1:27017/collegeComplaintSystem"
    );

    console.log("Local MongoDB Connected Successfully");
  } catch (error) {
    console.log("Local MongoDB Connection Failed:", error.message);
    throw error;
  }
};

module.exports = {
  connectLocalDB,
  localConnection,
};
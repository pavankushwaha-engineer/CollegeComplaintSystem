const mongoose = require("mongoose");
const dns = require("node:dns");
dns.setServers(["8.8.8.8"]);

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Atlas Connected Successfully");
    } catch (error) {
        console.log("MongoDB Connection Failed:", error.message);
        throw error;
    }
};

module.exports = connectDB;








// const mongoose = require("mongoose");

// const connectDB = async () => {
//     try {
//         await mongoose.connect("mongodb://127.0.0.1:27017/collegeComplaintSystem");

//         console.log("Connected Database:", mongoose.connection.name);
//         console.log("Local MongoDB Connected Successfully");

//     } catch (error) {
//         console.log("Local MongoDB Connection Failed:", error.message);
//         throw error;
//     }
// };

// module.exports = connectDB;



// const mongoose = require("mongoose");
// const dns = require("dns");

// // Change DNS server
// dns.setServers(["8.8.8.8"]);

// const connectDB = async () => {
//     try {
//         await mongoose.connect(process.env.MONGO_URI);
//         console.log("Connected Database:", mongoose.connection.name);

//         console.log("MongoDB Connected Successfully");

//     } catch (error) {
//         console.log("MongoDB Connection Failed");
//         throw error;
//     }
// };

// module.exports = connectDB;
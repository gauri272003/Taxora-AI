const mongoose = require("mongoose");// Importing the mongoose library to interact with MongoDB

const connectDB = async () => {//connectDB is an asynchronous function that connects to the MongoDB database using the connection string from environment variables
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully");
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
};

module.exports = connectDB;// Exporting the connectDB function so it can be used in other parts of the application
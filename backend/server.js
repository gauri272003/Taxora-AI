require("dotenv").config();// Load environment variables from .env file



const app = require("./src/app");// importing the express app from src/app.js
const connectDB = require("./src/config/db");// importing the connectDB function from src/config/db.js


connectDB();// Calling the connectDB function to establish a connection to the MongoDB database

const PORT = process.env.PORT || 5000;// Set the port to the value from environment variables or default to 5000

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
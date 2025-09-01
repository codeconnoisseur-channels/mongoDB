//Import our Mongoose
const mongoose = require("mongoose");
require("dotenv").config();
//Connect to DB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((error) => {
    console.log("Error connecting to Database:", error.message);
  });

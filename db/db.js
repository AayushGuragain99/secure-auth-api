const mongoose = require("mongoose");

const connectToDatabase = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("Database is connected");
  } catch (error) {
    console.log(process.env.DB_URL);
    console.error(`Error while connecting database: ${error.message}`);
  }
};

module.exports = connectToDatabase;
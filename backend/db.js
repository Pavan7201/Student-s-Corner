const mongoose = require("mongoose");

const url = process.env.DATABASE_URL;

module.exports.connect = async () => {
  
  if (!url) {
    throw new Error("DATABASE_URL is not defined");
  }

  await mongoose.connect(url);

  console.log("MongoDB is connected successfully");
};

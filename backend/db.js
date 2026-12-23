const mongoose = require("mongoose");

module.exports.connect = async () => {
  const url = process.env.DATABASE_URL;

  if (!url) {
    throw new Error("DATABASE_URL is not defined");
  }

  await mongoose.connect(url);

  console.log("MongoDB connected successfully");
};
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");

const seedAdmin = async () => {
  const email = process.env.ADMIN_EMAIL || "admin@airexpresservices.com";
  const password = process.env.ADMIN_PASSWORD || "admin123";
  const name = process.env.ADMIN_NAME || "AIREXPRESSERVICES Admin";
  const phone = process.env.ADMIN_PHONE || "8800262022";

  await connectDB();

  let admin = await User.findOne({ email }).select("+password");
  if (admin) {
    admin.name = name;
    admin.phone = phone;
    admin.role = "admin";
    admin.isActive = true;
    if (process.env.ADMIN_PASSWORD) admin.password = password;
    await admin.save();
  } else {
    admin = await User.create({ name, email, phone, password, role: "admin" });
  }

  console.log(`Admin ready: ${admin.email}`);
  await mongoose.disconnect();
};

seedAdmin()
  .then(() => process.exit(0))
  .catch(async (error) => {
    console.error(error.message);
    await mongoose.disconnect();
    process.exit(1);
  });

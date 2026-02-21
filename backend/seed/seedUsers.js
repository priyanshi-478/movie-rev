import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected for user seeding"))
  .catch(err => {
    console.error(err);
    process.exit(1);
  });

const users = [
  {
    username: "admin",
    email: "admin@reviewflix.com",
    password: "admin123"
  },
  {
    username: "priyanshi",
    email: "priyanshi@test.com",
    password: "password123"
  }
];

const importUsers = async () => {
  try {
    await User.deleteMany();

    // ❗ DO NOT HASH HERE
    await User.insertMany(users);

    console.log("✅ Users seeded successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importUsers();


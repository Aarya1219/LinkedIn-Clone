import express from "express";
import mongoose from "mongoose";   // ✅ this line is missing
import dotenv from "dotenv";
import userRoutes from "./routes/user.routes.js";

dotenv.config();

const app = express();

app.use(express.json());   // ✅ parse JSON body
app.use(express.urlencoded({ extended: true })); // optional: for form data
// ... your routes and middlewares

app.use("/", userRoutes);
const start = async () => {
  try {
    await mongoose.connect(
      process.env.MONGO_URI || "mongodb+srv://aaryakalawat:68bd1f4f1085@linkedinclone.vdxttpa.mongodb.net/linkedinClone",
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    );
    console.log("✅ Connected to MongoDB Atlas");

    app.listen(9080, () => {
      console.log("🚀 Server running on http://localhost:9080");
    });
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  }
};
start();

import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ["student", "admin", "faculty"],
      default: "student"
    },
    refreshToken: String
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);

import mongoose from "mongoose";
const testSchema = new mongoose.Schema(
  {
    mcqs: [
      {
        question: String,
        options: [String],
        correctAnswer: Number
      }
    ],
    coding: {
      question: String,
      expectedOutput: String
    },
    score: {
      type: Number,
      default: 0
    },
    passed: {
      type: Boolean,
      default: false
    },
    attempts: {
      type: Number,
      default: 0
    },
    maxAttempts: {
      type: Number,
      default: 1
    }

  },
  { timestamps: true }
);

export default mongoose.model("Test", testSchema);


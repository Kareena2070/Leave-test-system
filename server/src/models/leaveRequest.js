import mongoose from "mongoose";

const leaveRequestSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    reason: {
      type: String,
      required: true
    },
    fromDate: Date,
    toDate: Date,
    status: {
      type: String,
      enum: ["PENDING", "TEST_ASSIGNED", "APPROVED", "REJECTED"],
      default: "PENDING"
    },
    test: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Test"
    }
  },
  { timestamps: true }
);

export default mongoose.model("LeaveRequest", leaveRequestSchema);

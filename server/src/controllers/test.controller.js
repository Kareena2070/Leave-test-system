import Test from "../models/Test.js";
import LeaveRequest from "../models/LeaveRequest.js";
import evaluateTest from "../services/testEvaluation.service.js";

export const submitTest = async (req, res) => {
  try {
    const { testId, answers } = req.body;
    const userId = req.user.id;

    // 1️⃣ Find test
    const test = await Test.findById(testId);
    if (!test) {
      return res.status(404).json({ message: "Test not found" });
    }

    // 2️⃣ Attempt limit check (ANTI-CHEATING)
    if (test.attempts >= test.maxAttempts) {
      return res
        .status(403)
        .json({ message: "Maximum test attempts exceeded" });
    }

    // 3️⃣ Find leave linked to this test
    const leave = await LeaveRequest.findOne({ test: testId });
    if (!leave) {
      return res.status(404).json({ message: "Leave request not found" });
    }

    // 4️⃣ Ownership check (SECURITY)
    if (leave.student.toString() !== userId) {
      return res.status(403).json({ message: "Unauthorized submission" });
    }

    // 5️⃣ Prevent resubmission after final decision
    if (leave.status === "APPROVED" || leave.status === "REJECTED") {
      return res
        .status(400)
        .json({ message: "Test already evaluated" });
    }

    // 6️⃣ Evaluate test
    const { score, passed } = evaluateTest(test, answers);

    // 7️⃣ Update test
    test.score = score;
    test.passed = passed;
    test.attempts += 1;
    await test.save();

    // 8️⃣ Update leave status automatically
    leave.status = passed ? "APPROVED" : "REJECTED";
    await leave.save();

    // 9️⃣ Final response
    res.json({
      message: "Test submitted successfully",
      score,
      passed,
      leaveStatus: leave.status
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

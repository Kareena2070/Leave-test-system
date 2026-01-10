import LeaveRequest from "../models/LeaveRequest.js";
import Test from "../models/Test.js";
import generateTest from "../services/testGeneration.service.js";

export const applyLeave = async (req, res) => {
  const { reason, fromDate, toDate } = req.body;

  // 1. Create leave request
  const leave = await LeaveRequest.create({
    student: req.user.id,
    reason,
    fromDate,
    toDate
  });

  // 2. Auto-generate test
  const testData = await generateTest();
  const test = await Test.create(testData);

  // 3. Assign test & update status
  leave.test = test._id;
  leave.status = "TEST_ASSIGNED";
  await leave.save();

  res.status(201).json({
    message: "Leave request submitted. Test assigned.",
    leaveId: leave._id,
    testId: test._id
  });
};

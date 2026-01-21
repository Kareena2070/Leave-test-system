const evaluateTest = (test, answers) => {
  let score = 0;

  test.mcqs.forEach((q, index) => {
    if (answers.mcqs[index] === q.correctAnswer) {
      score += 1;
    }
  });

  const passed = score >= 1; // simple rule

  return { score, passed };
};

export default evaluateTest;

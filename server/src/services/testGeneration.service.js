const generateTest = async () => {
  return {
    mcqs: [
      {
        question: "What is closure in JavaScript?",
        options: [
          "A function inside another function",
          "Block scope",
          "Variable hoisting",
          "None"
        ],
        correctAnswer: 0
      }
    ],
    coding: {
      question: "Write a function to reverse a string",
      expectedOutput: "olleh"
    }
  };
};

export default generateTest;

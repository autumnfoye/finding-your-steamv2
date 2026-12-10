import React, { useState } from 'react';
        
//dont ask any questions

// 1. Define your survey questions and answer keys
const QUESTIONS = [
  {
    id: 1,
    text: "What is a subject in school that you liked or are interested in?",
    options: [
      { text: "Science Class", value: "A" },
      { text: "Math Class", value: "B" },
      { text: "Art Class", value: "C" },
      { text: "Technical Class", value: "D"}
    ]
  },
  {
    id: 2,
    text: "Which career path sounds the most interesting?:",
    options: [
      { text: "Biomedical Researcher", value: "A" },
      { text: "Quantative Analysis", value: "B" },
      { text: "Special Effects Artist", value: "C" },
      { text: "Civil Engineer", value: "D"}
    ]
  },
  {
    id: 3,
    text: "If you were to join a club at school which club would you join?",
    options: [
      { text: "Science Olympiad", value: "A" },
      { text: "Mathletes", value: "B"},
      { text: "Art Club", value: "C" },
      { text: "Robotics Club", value: "D" }
    ]
  }
];

// 2. Define the personality outcomes mapped to the majority answer
const RESULTS_MAP = {
  A: {
    title: "You like Science!",
    description: "You gain energy from being around others and love dynamic environments."
  },
  B: {
    title: "You like Mathmatics!",
    description: "You love peace, quiet, deep thinking, and recharging in your own space."
  },
  C: {
    title: "You like Art!",
    description: "You love hands-on experiences, nature, and living life on the go."
  },
  D: {
    title: "You like Engineering/Technology!",
    description:""
  }
};

export default function Survey2() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [surveyResult, setSurveyResult] = useState(null);

  // Handle option button click
  const handleAnswerClick = (selectedValue) => {
    const updatedAnswers = [...answers, selectedValue];
    setAnswers(updatedAnswers);

    const nextQuestion = currentQuestionIndex + 1;
    if (nextQuestion < QUESTIONS.length) {
      // Advance to next question
      setCurrentQuestionIndex(nextQuestion);
    } else {
      // End of survey: calculate the majority value
      calculateResult(updatedAnswers);
    }
  };

  // The logic to find "Mostly A", "Mostly B", etc.
  const calculateResult = (allAnswers) => {
    const counts = {};
    let maxCount = 0;
    let majorityValue = 'A'; // default fallback

    allAnswers.forEach((val) => {
      counts[val] = (counts[val] || 0) + 1;
      if (counts[val] > maxCount) {
        maxCount = counts[val];
        majorityValue = val;
      }
    });

    setSurveyResult(RESULTS_MAP[majorityValue]);
  };

  // Reset survey state
  const resetSurvey = () => {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setSurveyResult(null);
  };

  // Render Result Page
  if (surveyResult) {
    return (
      <div className="survey-container result-card">
        <h2>Your Result: {surveyResult.title}</h2>
        <p>{surveyResult.description}</p>
        <button className="btn reset-btn" onClick={resetSurvey}>Retake Survey</button>
      </div>
    );
  }

  // Render Question Page
  const currentQuestion = QUESTIONS[currentQuestionIndex];
  return (
    <div className="survey-container">
      <div className="progress-bar">
        Question {currentQuestionIndex + 1} of {QUESTIONS.length}
      </div>
      <h2 className="question-text">{currentQuestion.text}</h2>
      <div className="options-grid">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            className="btn option-btn"
            onClick={() => handleAnswerClick(option.value)}
          >
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
}
import React, { useState, useEffect } from "react";
import "./InterviewSession.css";

const sampleQuestions = [
  {
    id: 1,
    question: "What is a closure in JavaScript?",
  },
  {
    id: 2,
    question: "Explain event delegation in JavaScript.",
  },
  {
    id: 3,
    question: "What is the difference between let, const, and var?",
  },
];

const InterviewPage = () => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(60); // 60 seconds per question

  const currentQuestion = sampleQuestions[currentQIndex];

  // Timer logic
  useEffect(() => {
    const timer =
      timeLeft > 0 &&
      setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);

    if (timeLeft === 0) {
      handleNext();
    }

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleAnswerChange = (e) => {
    setAnswers({ ...answers, [currentQuestion.id]: e.target.value });
  };

  const handleNext = () => {
    if (currentQIndex < sampleQuestions.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
      setTimeLeft(60); // reset timer for next question
    } else {
      alert("Interview completed! Submitting answers...");
      console.log("User answers:", answers);
      // Here you can send `answers` to backend
    }
  };

  return (
    <div className="interview-container">
      
      <h2>Interview Session</h2>
      <div className="timer">Time Left: {timeLeft}s</div>

      <div className="question-card">
        <p>
          <strong>
            Question {currentQIndex + 1} of {sampleQuestions.length}:
          </strong>
        </p>
        <p>{currentQuestion.question}</p>

        <textarea
          placeholder="Type your answer here..."
          value={answers[currentQuestion.id] || ""}
          onChange={handleAnswerChange}
        ></textarea>
      </div>

      <button className="next-btn" onClick={handleNext}>
        {currentQIndex < sampleQuestions.length - 1 ? "Next" : "Submit"}
      </button>
    </div>
  );
};

export default InterviewPage;
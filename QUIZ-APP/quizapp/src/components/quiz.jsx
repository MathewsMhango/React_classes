
import React, { useState } from "react";
import Results from "./results";

// Quiz component to display questions and handle user interactions
function Quiz() {
    const questionBank = [ // Array of questions, options, and answers
        {
            question: "What is the capital of France?",
            options: ["Paris", "London", "Berlin", "Madrid"],
            answer: "Paris",
        },
        {
            question: "which language is used for web apps?",
            options: ["JavaScript", "Python", "Java", "C++"],
            answer: "JavaScript",
        },
        {
            question: "What does JSX stand for?",
            options: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "None of the above"],
            answer: "JavaScript XML",
        },
    ]; 
// Initialize user answers state with null values for each question
    const initialAnswers = Array(questionBank.length).fill(null);

    const [userAnswers, setUserAnswers] = useState(initialAnswers);// State to track user answers for each question

    const[currentQuestion, setCurrentQuestion] = useState(0);// State to track the current question index

    const [isQuizFinished, setIsQuizFinished] = useState(false); // State to track if the quiz is completed

    const selectedAnswer = userAnswers[currentQuestion]; // Get the selected answer for the current question

    function handleOptionClick(option) {
        const newUserAnswers = [...userAnswers]; // Create a copy of the user answers array
        newUserAnswers[currentQuestion] = option; // Update the user's answer for the current question

        setUserAnswers(newUserAnswers);

       
        } // Update the user answers state with the new answer

    // Move to the next question after selecting an option

    function goToNext() {
        if (currentQuestion === questionBank.length - 1) {
            setIsQuizFinished(true);
        } else {
            setCurrentQuestion(currentQuestion + 1);
        }
    }

    function goToPrev() {
        if (currentQuestion > 0) {
            setCurrentQuestion(currentQuestion - 1);
        } // Check if the current question is not the first one before moving to the previous question

        // Handle option click logic here
    }

    function restartQuiz(){
        
    }

    if (isQuizFinished) {
        return <Results
         userAnswers={userAnswers}
         questionBank={questionBank}
         restartQuiz={restartQuiz} />; // Render the Results component when the quiz is completed
    }

    return (
        <div >   
        <h2 >Question {currentQuestion + 1}</h2>
        <p className= "question">{questionBank[currentQuestion].question}</p>

        {questionBank[currentQuestion].options.map((option) => (
                <button className={"option" + (selectedAnswer === option ? " selected" : "")} onClick={() => handleOptionClick(option)}>
                    {option} 
                </button> 
            ))} 
           

            <div className="nav-buttons">
                <button className="button" onClick={goToPrev} disabled={currentQuestion === 0}>
                    Previous
                </button>
                <button className="button" onClick={goToNext} disabled={!selectedAnswer}>

                    {currentQuestion === questionBank.length - 1 ? "Finish Quiz" : "Next"}
                </button>
            </div>
        </div>
    );
} 

export default Quiz;
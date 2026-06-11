function Results({ questionBank, userAnswers,restartQuiz }) {
    function getScore() {
        let finalscore = 0;

        userAnswers.forEach((answer, index) => {
            if (answer === questionBank[index].answer) {
                finalscore++;
            }
        });

        return finalscore;
    }

    const score = getScore();

   

    return (
        <div>
            <h2>Quiz completed!</h2>
            <p>Your Score: {score}/{questionBank.length}</p>
            <button className="restart-button" onclick={restartQuiz}>Restart Quiz</button>
        </div>
    );
}

export default Results;

import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';

const QuizResultPage = () => {
    const location = useLocation();
    const { results, questions, lessonTitle } = location.state || {};

    useEffect(() => {
        window.scrollTo(0, 0);
        if (lessonTitle) {
            document.title = `Wynik quizu - ${lessonTitle}`;
        }
    }, [lessonTitle]);

    if (!results) {
        return (
            <div className="app-container">
                <div className="content-container" style={{ textAlign: 'center' }}>
                    <h2>Nie znaleziono wyników</h2>
                    <p>Wróć do listy lekcji, aby rozpocząć nowy quiz.</p>
                    <Link to="/quizzes" className="btn-back">Wróć do quizów</Link>
                </div>
            </div>
        );
    }

    const { score, correctCount, totalCount, detailedResults } = results;
    const isSuccess = score >= 50;

    return (
        <div className="app-container quiz-result-view">
            <h1 className="main-logo">GrammarMaster</h1>

            <div className="content-container result-card">
                <div className={`score-summary-header ${isSuccess ? 'success' : 'failure'}`}>
                    <h2 style={{ color: isSuccess ? 'var(--color-success)' : 'var(--color-link-error)' }}>
                        {isSuccess ? '🎉 Gratulacje!' : '😟 Spróbuj ponownie!'}
                    </h2>
                    <div className="score-display">
                        {score}%
                    </div>
                    <p className="score-details">
                        Lekcja: <strong>{lessonTitle}</strong><br />
                        Wynik: <strong>{correctCount}</strong> z <strong>{totalCount}</strong> poprawnych odpowiedzi
                    </p>
                </div>

                <div className="detailed-feedback">
                    <h3>Recenzja odpowiedzi:</h3>

                    {questions && questions.map((q, index) => {
                        const feedback = detailedResults[q.id];
                        if (!feedback) return null;

                        return (
                            <div key={q.id} className={`feedback-item ${feedback.isCorrect ? 'correct' : 'incorrect'}`}>
                                <div className="feedback-content">
                                    <span className="feedback-icon">{feedback.isCorrect ? '✅' : '❌'}</span>
                                    <div className="feedback-text">
                                        <p className="question-title">
                                            {index + 1}. {q.question_text}
                                        </p>

                                        {!feedback.isCorrect ? (
                                            <div className="answer-comparison">
                                                <p>Twoja odpowiedź jest niepoprawna</p>
                                                <p>Poprawna: <span className="correct-ans">{feedback.correctAnswer}</span></p>
                                            </div>
                                        ) : (
                                            <p className="success-msg">Brawo! Poprawna odpowiedź.</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="result-actions">
                    <Link to="/panel" className="btn-secondary" style={{ flex: 1, textAlign: 'center' }}>
                        Wróć do panelu
                    </Link>
                    <Link to="/quizzes" className="btn-nav-next quiz" style={{ flex: 1, textAlign: 'center' }}>
                        Inne quizy
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default QuizResultPage;
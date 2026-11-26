import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import GrammarService from '../services/grammar.service';

const QuizPage = () => {
    const { lessonId } = useParams();
    const navigate = useNavigate();

    const [questions, setQuestions] = useState([]);
    const [lessonTitle, setLessonTitle] = useState('');
    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const lessonResponse = await GrammarService.getLessonDetails(lessonId);
                setLessonTitle(lessonResponse.data.title || `Lekcja ID: ${lessonId}`);

                const questionsResponse = await GrammarService.getQuestions(lessonId, 'quiz');
                const fetchedQuestions = questionsResponse.data;
                setQuestions(fetchedQuestions);

                const initialAnswers = fetchedQuestions.reduce((acc, q) => {
                    acc[q.id] = null;
                    return acc;
                }, {});
                setAnswers(initialAnswers);
                setLoading(false);
            } catch (err) {
                const errMessage = err.response?.data?.message || err.message;
                setError("Nie udało się pobrać danych quizu: " + errMessage);
                setLoading(false);
            }
        };
        fetchData();
    }, [lessonId]);

    useEffect(() => {
        document.title = lessonTitle ? `Quiz - ${lessonTitle}` : "Ładowanie quizu...";
    }, [lessonTitle]);

    const handleAnswerChange = (questionId, selectedAnswer) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: selectedAnswer
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const allAnswered = questions.every(q => answers[q.id] !== null);

        if (!allAnswered) {
            alert("Proszę odpowiedzieć na wszystkie pytania przed sprawdzeniem.");
            return;
        }

        GrammarService.checkAnswers(answers, lessonId, 'quiz')
            .then(response => {
                if (response.data) {
                    navigate('/quiz-result', {
                        state: {
                            results: response.data,
                            questions: questions,
                            userAnswers: answers,
                            lessonTitle: lessonTitle
                        }
                    });
                }
            })
            .catch(err => {
                const errMessage = err.response?.data?.message || "Błąd podczas sprawdzania odpowiedzi.";
                setError("Błąd podczas sprawdzania odpowiedzi: " + errMessage);
            });
    };

    if (loading) return <div className="loading">Ładowanie quizu...</div>;
    if (error) return <div className="error" style={{ color: 'red', textAlign: 'center', marginTop: '20px' }}>{error}</div>;

    return (
        <div className="app-container quiz-page">
            <h1 className="main-logo">GrammarMaster</h1>
            <div className="content-container" style={{ maxWidth: '100%', padding: '20px' }}>
                <div className="list-header-row">
                    <div className="list-header">
                        <span className="context-icon">📝</span>
                        <h2>Quiz: {lessonTitle}</h2>
                    </div>
                    <Link to="/quizzes" className="btn-back">← Wróć do listy quizów</Link>
                </div>

                <form onSubmit={handleSubmit}>
                    {questions.map((q, index) => {
                        let optionsObject = {};
                        try {
                            optionsObject = typeof q.options === 'string' ? JSON.parse(q.options) : q.options;
                        } catch (e) {
                            return <div key={q.id}>Błąd danych pytania.</div>;
                        }

                        return (
                            <div key={q.id} className="question-block">
                                <p style={{ fontWeight: 'bold', fontSize: '18px', marginBottom: '15px' }}>
                                    {index + 1}. {q.question_text}
                                </p>

                                <div className="options-list">
                                    {Object.entries(optionsObject).map(([key, value]) => {
                                        const isSelected = answers[q.id] === value;
                                        return (
                                            <label key={key} className={`option-label ${isSelected ? 'selected' : ''}`}>
                                                <input
                                                    type="radio"
                                                    name={`question-${q.id}`}
                                                    value={value}
                                                    checked={isSelected}
                                                    onChange={() => handleAnswerChange(q.id, value)}
                                                    style={{ marginRight: '15px', transform: 'scale(1.3)' }}
                                                />
                                                <span style={{ fontSize: '16px' }}>{key}: {value}</span>
                                            </label>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}

                    <div className="quiz-submit-container">
                        <button type="submit" className="btn-submit-quiz">
                            Sprawdź wyniki i zakończ quiz
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default QuizPage;
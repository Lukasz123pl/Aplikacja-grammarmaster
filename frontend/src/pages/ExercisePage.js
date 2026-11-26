import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import GrammarService from '../services/grammar.service';

const ExercisePage = () => {
    const { lessonId } = useParams();
    const topRef = useRef(null);
    const [questions, setQuestions] = useState([]);
    const [lessonTitle, setLessonTitle] = useState('');
    const [answers, setAnswers] = useState({});
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const scrollToTop = () => {
        if (topRef.current) {
            topRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    useEffect(() => {
        scrollToTop();
        const fetchExercisesAndTitle = async () => {
            setLoading(true);
            try {
                const lessonResponse = await GrammarService.getLessonDetails(lessonId);
                setLessonTitle(lessonResponse.data.title || `Lekcja ID: ${lessonId}`);
                const questionsResponse = await GrammarService.getQuestions(lessonId, 'exercise');
                setQuestions(questionsResponse.data);

                const initialAnswers = questionsResponse.data.reduce((acc, q) => {
                    acc[q.id] = '';
                    return acc;
                }, {});
                setAnswers(initialAnswers);
                setLoading(false);
            } catch (err) {
                setError("Nie udało się pobrać ćwiczeń.");
                setLoading(false);
            }
        };
        fetchExercisesAndTitle();
    }, [lessonId]);

    useEffect(() => {
            document.title = lessonTitle ? `Ćwiczenia - ${lessonTitle}` : "Ładowanie ćwiczeń...";
    }, [lessonTitle]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const allAnswered = questions.every(q => answers[q.id] && answers[q.id].trim() !== '');

        if (!allAnswered) {
            alert("Proszę odpowiedzieć na wszystkie ćwiczenia.");
            return;
        }

        GrammarService.checkAnswers(answers)
            .then(response => {
                setResults(response.data);
                setTimeout(() => scrollToTop(), 100);
            })
            .catch(() => setError("Błąd podczas sprawdzania odpowiedzi."));
    };

    const handleRepeat = () => {
        setResults(null);
        setAnswers(questions.reduce((acc, q) => ({ ...acc, [q.id]: '' }), {}));
        scrollToTop();
    };

    if (loading) return <div className="loading-spinner">Ładowanie ćwiczeń...</div>;

    return (
        <div className="main-panel-container">
            <h1 className="main-logo" ref={topRef}>GrammarMaster</h1>

            <div className="content-container exercise-page">
                <div className="list-header-row">
                    <div className="list-header">
                        <h2>Ćwiczenia - {lessonTitle}</h2>
                    </div>
                    <Link to="/exercises" className="btn-back">← Wróć do listy ćwiczeń</Link>
                </div>

                {results && (
                    <div className="score-box success">
                        <h3>Wynik: {results.score}%</h3>
                        <p>Poprawne odpowiedzi: {results.correctCount}/{results.totalCount}</p>
                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '15px' }}>
                            <button className="btn-secondary" onClick={handleRepeat}>Powtórz</button>
                            <Link to="/lessons" className="btn-secondary">Lista lekcji</Link>
                        </div>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="exercise-form">
                    {questions.map((q, index) => (
                        <div key={q.id} className="exercise-question-block">
                            <h3 className="question-number">{index + 1}. Wypełnij luki:</h3>
                            <div className="question-text-row">
                                {q.question_text.split('_____')[0]}
                                <input
                                    type="text"
                                    className="exercise-input"
                                    value={answers[q.id] || ''}
                                    onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                                    disabled={results !== null}
                                />
                                {q.question_text.split('_____')[1]}
                            </div>

                            {results?.detailedResults?.[q.id] && (
                                <div className={`feedback-exercise ${results.detailedResults[q.id].isCorrect ? 'correct' : 'incorrect'}`}>
                                    {results.detailedResults[q.id].isCorrect
                                        ? '✅ Poprawnie!'
                                        : `❌ Poprawna odpowiedź: ${results.detailedResults[q.id].correctAnswer}`}
                                </div>
                            )}
                        </div>
                    ))}

                    <div className="button-container-center">
                        <button type="submit" className="btn-primary check-btn" disabled={results !== null}>
                            Sprawdź odpowiedzi
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ExercisePage;
import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import DataService from "../../services/data.service";

const QuestionFormPage = () => {
    const { lessonId, type, questionId } = useParams();
    const navigate = useNavigate();
    const isEdit = !!questionId;
    const topRef = useRef(null);

    const [questionText, setQuestionText] = useState("");
    const [correctAnswer, setCorrectAnswer] = useState("");
    const [options, setOptions] = useState(["", "", ""]);
    const [message, setMessage] = useState("");

    const scrollToTop = () => {
        if (topRef.current) {
            topRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    useEffect(() => {
        const action = isEdit ? "Edytuj" : "Dodaj";
        const category = type === 'quiz' ? "pytanie quizowe" : "pytanie ćwiczeniowe";
        document.title = `${action} ${category}`;
        scrollToTop();
    }, [isEdit, type]);

    useEffect(() => {
        if (isEdit) {
            DataService.getQuestions(lessonId, type)
                .then(response => {
                    const q = response.data.find(item => item.id === parseInt(questionId));
                    if (q) {
                        setQuestionText(q.question_text);
                        setCorrectAnswer(q.correct_answer);

                        if (q.type === 'quiz' && q.options) {
                            let parsedData = q.options;

                            if (typeof q.options === 'string') {
                                try {
                                    parsedData = JSON.parse(q.options);
                                } catch (e) {
                                    console.error("Błąd parsowania opcji (string):", e);
                                    const fallback = q.options.split('|');
                                    setOptions(fallback.length >= 3 ? fallback.slice(0, 3) : ["", "", ""]);
                                    return;
                                }
                            }

                            if (parsedData && typeof parsedData === 'object') {
                                setOptions([
                                    parsedData.A || "",
                                    parsedData.B || "",
                                    parsedData.C || ""
                                ]);
                            }
                        }
                    }
                })
                .catch(e => {
                    console.error("Błąd pobierania pytania:", e);
                    setMessage("Nie udało się pobrać danych pytania.");
                });
        }
    }, [isEdit, questionId, lessonId, type]);

    const handleOptionChange = (index, value) => {
        const newOptions = [...options];
        newOptions[index] = value;
        setOptions(newOptions);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage("");

        let formattedOptions = null;
        if (type === 'quiz') {
            formattedOptions = JSON.stringify({
                "A": options[0],
                "B": options[1],
                "C": options[2]
            });
        }

        const questionData = {
            question_text: questionText,
            correct_answer: correctAnswer,
            type: type,
            options: formattedOptions
        };

        const saveAction = isEdit
            ? DataService.updateQuestion(questionId, questionData)
            : DataService.createQuestion(lessonId, questionData);

        saveAction
            .then(() => {
                navigate(`/instructor/manage/questions/${lessonId}/${type}`);
            })
            .catch(error => {
                setMessage("Błąd podczas zapisywania pytania.");
                scrollToTop();
                console.error(error);
            });
    };

    return (
        <div className="app-container">
            <h1 className="main-logo" ref={topRef}>GrammarMaster</h1>

            <div className="instructor-nav-row">
                <Link to={`/instructor/manage/questions/${lessonId}/${type}`} className="btn-back">
                    ← Wróć do listy
                </Link>
            </div>

            <div className="panel-box" style={{ maxWidth: '750px' }}>
                <h2 className="welcome-message" style={{ textAlign: 'center', marginBottom: '25px' }}>
                    {isEdit ? "Edytuj" : "Dodaj"} {type === 'quiz' ? "pytanie quizowe" : "pytanie ćwiczeniowe"}
                </h2>

                <form onSubmit={handleSubmit} className="admin-form">
                    <div className="form-group">
                        <label>Treść pytania:</label>
                        <textarea
                            className="admin-textarea"
                            rows="3"
                            placeholder={type === 'quiz' ? "Wpisz pytanie..." : "Użyj _____ (pięć podkreślników) dla luki, np. I _____ (go) to school."}
                            value={questionText}
                            onChange={(e) => setQuestionText(e.target.value)}
                            required
                        />
                    </div>

                    {type === 'quiz' && (
                        <div style={{ marginBottom: '10px', padding: '20px', background: 'var(--color-accent-bg)', borderRadius: '10px' }}>
                            <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '10px' }}>Opcje do wyboru:</label>
                            {options.map((opt, index) => (
                                <div key={index} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                                    <span style={{ marginRight: '15px', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                                        {String.fromCharCode(65 + index)}:
                                    </span>
                                    <input
                                        type="text"
                                        className="admin-input"
                                        placeholder={`Opcja ${String.fromCharCode(65 + index)}`}
                                        value={opt}
                                        onChange={(e) => handleOptionChange(index, e.target.value)}
                                        required={type === 'quiz'}
                                    />
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="form-group">
                        <label>Poprawna odpowiedź:</label>
                        {type === 'quiz' ? (
                            <select
                                className="admin-input"
                                value={correctAnswer}
                                onChange={(e) => setCorrectAnswer(e.target.value)}
                                required
                            >
                                <option value="">-- Wybierz poprawną opcję --</option>
                                {options.map((opt, index) => (
                                    opt && <option key={index} value={opt}>{opt}</option>
                                ))}
                            </select>
                        ) : (
                            <input
                                type="text"
                                className="admin-input"
                                placeholder="Wpisz słowo, które powinno pojawić się w luce"
                                value={correctAnswer}
                                onChange={(e) => setCorrectAnswer(e.target.value)}
                                required
                            />
                        )}
                    </div>

                    {message && (
                        <div className="feedback-exercise incorrect" style={{ textAlign: 'center', marginBottom: '15px' }}>
                            {message}
                        </div>
                    )}

                    <div className="button-container-center">
                        <button type="submit" className="check-btn">
                            {isEdit ? "Zapisz zmiany" : "Dodaj pytanie"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default QuestionFormPage;
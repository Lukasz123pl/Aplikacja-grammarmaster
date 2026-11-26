import React, { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import DataService from "../../services/data.service";

const ManageQuestionsPage = () => {
    const { lessonId, type } = useParams();
    const [questions, setQuestions] = useState([]);
    const [lessonTitle, setLessonTitle] = useState("");
    const [loading, setLoading] = useState(true);

    const isQuiz = type === 'quiz';
    const headerTitle = isQuiz ? "Zarządzanie pytaniami z quizu" : "Zarządzanie pytaniami z ćwiczeń";

    const backLink = `/instructor/manage/lessons?mode=${type === 'exercise' ? 'exercise' : 'quiz'}`;

    useEffect(() => {
        document.title = headerTitle;
    }, [headerTitle]);

    const loadData = useCallback(async () => {
        try {
            const lessonRes = await DataService.getLessonDetails(lessonId);
            setLessonTitle(lessonRes.data.title);

            const questionsRes = await DataService.getQuestions(lessonId, type);
            setQuestions(questionsRes.data);
        } catch (e) {
            console.error("Błąd ładowania danych", e);
        } finally {
            setLoading(false);
        }
    }, [lessonId, type]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const deleteQuestion = async (qId) => {
        if (window.confirm("Usunąć to pytanie?")) {
            await DataService.deleteQuestion(qId);
            loadData();
        }
    };

    if (loading) return <div className="app-container"><div className="panel-box">Ładowanie...</div></div>;

    return (
        <div className="app-container">
            <h1 className="main-logo">GrammarMaster</h1>

            <div className="instructor-nav-row">
                <Link to={backLink} className="btn-back">
                    ← Lista lekcji
                </Link>
            </div>

            <div className="panel-box" style={{ maxWidth: '900px' }}>
                <div className="manage-header">
                    <div>
                        <h2 className="welcome-message" style={{ margin: 0 }}>{headerTitle}</h2>
                        <p style={{ margin: '5px 0 0 0' }}>Lekcja: <strong>{lessonTitle}</strong></p>
                    </div>

                    <Link to={`/instructor/manage/questions/${lessonId}/${type}/add`} className="btn-add-new">
                        + Dodaj {isQuiz ? "pytanie" : "zadanie"}
                    </Link>
                </div>

                <table className="table" style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--color-accent-bg)' }}>
                            <th style={{ padding: '12px' }}>Treść pytania</th>
                            <th style={{ padding: '12px' }}>Poprawna odpowiedź</th>
                            <th style={{ padding: '12px', textAlign: 'right' }}>Akcje</th>
                        </tr>
                    </thead>
                    <tbody>
                        {questions.map(q => (
                            <tr key={q.id} style={{ borderBottom: '1px solid var(--color-accent-bg)' }}>
                                <td style={{ padding: '12px', verticalAlign: 'middle' }}>
                                    {q.question_text}
                                </td>
                                <td style={{ padding: '12px', verticalAlign: 'middle', fontWeight: 'bold', color: 'var(--color-success)' }}>
                                    {q.correct_answer || <span style={{ color: 'var(--color-link-error)', fontWeight: 'normal' }}>Brak odpowiedzi</span>}
                                </td>
                                <td style={{ padding: '12px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                                    <Link
                                        to={`/instructor/manage/questions/${lessonId}/${type}/edit/${q.id}`}
                                        className="action-btn btn-edit-bg"
                                    >
                                        Edytuj
                                    </Link>
                                    <button
                                        onClick={() => deleteQuestion(q.id)}
                                        className="action-btn btn-delete-bg"
                                    >
                                        Usuń
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageQuestionsPage;
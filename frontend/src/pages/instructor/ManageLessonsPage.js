import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import DataService from "../../services/data.service";

const ManageLessonsPage = () => {
    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(true);

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const mode = queryParams.get("mode");

    useEffect(() => {
        if (mode === 'exercise') {
            document.title = "Zarządzanie ćwiczeniami";
        } else if (mode === 'quiz') {
            document.title = "Zarządzanie quizami";
        } else {
            document.title = "Zarządzanie lekcjami";
        }
    }, [mode]);

    useEffect(() => {
        DataService.getAllLessons()
            .then((response) => {
                setLessons(response.data);
                setLoading(false);
            })
            .catch((e) => {
                console.error(e);
                setLoading(false);
            });
    }, []);

    const handleDelete = (id) => {
        if (window.confirm("Czy na pewno chcesz usunąć tę lekcję wraz ze wszystkimi pytaniami?")) {
            DataService.deleteLesson(id).then(() => {
                setLessons(lessons.filter((l) => l.id !== id));
            });
        }
    };

    const getPageTitle = () => {
        if (mode === 'exercise') return "Zarządzanie ćwiczeniami";
        if (mode === 'quiz') return "Zarządzanie quizami";
        return "Zarządzaj lekcjami";
    };

    if (loading) return <div className="main-panel-container"><div className="panel-box">Ładowanie...</div></div>;

    return (
        <div className="app-container">
            <h1 className="main-logo">GrammarMaster</h1>

            <div className="instructor-nav-row">
                <Link to="/instructor/dashboard" className="btn-back">
                    ← Powrót do panelu instruktora
                </Link>
            </div>

            <div className="panel-box" style={{ maxWidth: '800px' }}>
                <div className="manage-header">
                    <h2 className="welcome-message" style={{ margin: 0 }}>{getPageTitle()}</h2>

                    {!mode && (
                        <Link to="/instructor/add/lesson" className="btn-add-new">
                            + Dodaj nową lekcję
                        </Link>
                    )}
                </div>

                <table className="table" style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--color-accent-bg)' }}>
                            <th style={{ padding: '12px' }}>Tytuł lekcji</th>
                            <th style={{ padding: '12px', textAlign: 'right' }}>Akcje</th>
                        </tr>
                    </thead>
                    <tbody>
                        {lessons.map((lesson) => (
                            <tr key={lesson.id} style={{ borderBottom: '1px solid var(--color-accent-bg)' }}>
                                <td style={{ padding: '12px' }}>{lesson.title}</td>
                                <td style={{ padding: '12px', textAlign: 'right' }}>
                                    {mode ? (
                                        <Link
                                            to={`/instructor/manage/questions/${lesson.id}/${mode}`}
                                            className="action-btn btn-manage-bg"
                                        >
                                            Zarządzaj pytaniami
                                        </Link>
                                    ) : (
                                        <>
                                            <Link
                                                to={`/instructor/edit/lesson/${lesson.id}`}
                                                className="action-btn btn-edit-bg"
                                            >
                                                Edytuj
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(lesson.id)}
                                                className="action-btn btn-delete-bg"
                                            >
                                                Usuń
                                            </button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageLessonsPage;
import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import DataService from "../../services/data.service";

const EditLessonPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = id !== undefined;
    const topRef = useRef(null);

    const [lesson, setLesson] = useState({
        title: "",
        description: "",
        content_usage: "",
        content_structure: "",
        content_examples: ""
    });

    const [loading, setLoading] = useState(isEditMode);
    const [message, setMessage] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);

    const scrollToTop = () => {
        if (topRef.current) {
            topRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    useEffect(() => {
        document.title = isEditMode ? "Edytuj lekcję" : "Dodaj lekcję";
        scrollToTop();
    }, [isEditMode]);

    useEffect(() => {
        if (!isEditMode) {
            setLoading(false);
            return;
        }

        DataService.getLessonDetails(id)
            .then(response => {
                setLesson(response.data);
                setLoading(false);
            })
            .catch(e => {
                console.error("Błąd pobierania lekcji:", e);
                setMessage("Błąd: Nie udało się wczytać danych lekcji.");
                setLoading(false);
            });
    }, [id, isEditMode]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setLesson(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setMessage("");
        setIsSuccess(false);

        const saveAction = isEditMode
            ? DataService.updateLesson(id, lesson)
            : DataService.createLesson(lesson);

        saveAction
            .then(() => {
                setIsSuccess(true);
                setMessage(isEditMode ? "Lekcja została pomyślnie zaktualizowana!" : "Nowa lekcja została pomyślnie dodana!");

                scrollToTop();

                setTimeout(() => {
                    navigate("/instructor/manage/lessons");
                }, 2000);
            })
            .catch(error => {
                setIsSuccess(false);
                const backendMessage = error.response?.data?.message;
                if (backendMessage === "Validation error" || (backendMessage && backendMessage.toLowerCase().includes("exists"))) {
                    setMessage("Błąd: Lekcja o tym tytule już istnieje!");
                } else {
                    setMessage(backendMessage || "Wystąpił błąd podczas zapisywania danych.");
                }

                scrollToTop();
            });
    };

    if (loading) return <div className="app-container"><div className="panel-box">Ładowanie formularza...</div></div>;

    return (
        <div className="app-container">
            <h1 className="main-logo" ref={topRef}>GrammarMaster</h1>

            <div className="instructor-nav-row">
                <Link to="/instructor/manage/lessons" className="btn-back">
                    ← Powrót do listy
                </Link>
            </div>

            <div className="panel-box" style={{ maxWidth: '750px' }}>
                <h2 className="welcome-message" style={{ textAlign: 'center', marginBottom: '25px' }}>
                    {isEditMode ? "Edytuj lekcję" : "Dodaj nową lekcję"}
                </h2>

                {message && (
                    <div className={isSuccess ? "feedback-exercise correct" : "feedback-exercise incorrect"} style={{ textAlign: 'center', marginBottom: '20px' }}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="admin-form">
                    <div className="form-group">
                        <label>Tytuł lekcji:</label>
                        <input
                            type="text"
                            name="title"
                            className="admin-input"
                            placeholder="np. Present Simple"
                            value={lesson.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Krótki opis:</label>
                        <textarea
                            name="description"
                            className="admin-textarea"
                            rows="2"
                            placeholder="Krótki opis lekcji..."
                            value={lesson.description}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Użycie:</label>
                        <textarea
                            name="content_usage"
                            className="admin-textarea"
                            rows="5"
                            placeholder="Kiedy używamy tego czasu?"
                            value={lesson.content_usage}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Budowa:</label>
                        <textarea
                            name="content_structure"
                            className="admin-textarea"
                            rows="5"
                            placeholder="Jak tworzymy twierdzenia, przeczenia i pytania?"
                            value={lesson.content_structure}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Przykłady:</label>
                        <textarea
                            name="content_examples"
                            className="admin-textarea"
                            rows="5"
                            placeholder="Wpisz przykładowe zdania"
                            value={lesson.content_examples}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="button-container-center">
                        <button type="submit" className="check-btn">
                            {isEditMode ? "Zapisz zmiany" : "Utwórz lekcję"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditLessonPage;
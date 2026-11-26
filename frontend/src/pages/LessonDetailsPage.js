import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import GrammarService from '../services/grammar.service';

const LessonDetailsPage = () => {
    const { lessonId } = useParams();
    const [lesson, setLesson] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        window.scrollTo(0, 0);

        setLoading(true);
        GrammarService.getLessonDetails(lessonId)
            .then(response => {
                setLesson(response.data);
                setLoading(false);
            })
            .catch(err => {
                setError("Nie udało się pobrać szczegółów lekcji. Sprawdź połączenie z serwerem.");
                setLoading(false);
            });
    }, [lessonId]);

    useEffect(() => {
        if (lesson && lesson.title) {
            document.title = `Lekcja - ${lesson.title}`;
        } else {
            document.title = "Ładowanie lekcji...";
        }
    }, [lesson]);

    if (loading) return <div className="loading-spinner">Ładowanie lekcji...</div>;
    if (error) return <div className="error-message" style={{ textAlign: 'center', marginTop: '50px' }}>{error}</div>;
    if (!lesson) return <div className="error-message">Brak danych lekcji.</div>;

    return (
        <div className="main-panel-container">
            <h1 className="main-logo">GrammarMaster</h1>

            <div className="list-container lesson-details-view">
                <div className="list-header-row">
                    <div className="list-header">
                        <h2 className="lesson-title-header">{lesson.title}</h2>
                    </div>
                    <Link to="/lessons" className="btn-back">
                        ← Wróć do listy lekcji
                    </Link>
                </div>

                <section className="lesson-section">
                    <h3 className="section-subtitle">📝 Kiedy używamy?</h3>
                    <div className="section-body" style={{ whiteSpace: 'pre-wrap' }}>
                        {lesson.content_usage || "Brak szczegółów dotyczących użycia."}
                    </div>
                </section>

                <section className="lesson-section">
                    <h3 className="section-subtitle">🏗️ Budowa (Konstrukcja)</h3>
                    <div className="section-body" style={{ whiteSpace: 'pre-wrap' }}>
                        {lesson.content_structure || "Brak szczegółów dotyczących budowy."}
                    </div>
                </section>

                <section className="lesson-section">
                    <h3 className="section-subtitle">💡 Przykłady</h3>
                    <div className="section-body examples-box" style={{ whiteSpace: 'pre-wrap' }}>
                        {lesson.content_examples || "Brak przykładów dla tej lekcji."}
                    </div>
                </section>

                <hr style={{ margin: '30px 0', border: '0', borderTop: '1px solid #eee' }} />

                <div className="lesson-footer-nav">
                    <Link to={`/exercise/${lessonId}`} className="btn-nav-next exercise">
                        <span>✍️ Przejdź do ćwiczeń</span>
                    </Link>
                    <Link to={`/quiz/${lessonId}`} className="btn-nav-next quiz">
                        <span>🧠 Przejdź do quizu</span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default LessonDetailsPage;
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import GrammarService from '../services/grammar.service';
import AuthService from '../services/auth.service';

const getContext = (type) => {
    switch (type) {
        case 'lekcje':
            return { title: "Lista lekcji", path: "/lesson/", icon: "📖" };
        case 'ćwiczenia':
            return { title: "Lista ćwiczeń", path: "/exercise/", icon: "✍️" };
        case 'quizy':
            return { title: "Lista quizów", path: "/quiz/", icon: "🧠" };
        default:
            return { title: "Lista treści", path: "/lesson/", icon: "📚" };
    }
}

const ListsPage = ({ type }) => {
    const context = getContext(type);
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
        document.title = `${context.title} | GrammarMaster`;
    }, [context.title]);

    useEffect(() => {
        setLoading(true);
        setError(null);

        let fetchMethod = GrammarService.getLessonsList();

        fetchMethod
            .then(response => {
                setItems(response.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Błąd ładowania listy:", err);
                if (err.response && err.response.status === 401) {
                    AuthService.logout();
                    navigate("/login");
                }
                setError(`Nie udało się pobrać danych dla: ${type}.`);
                setLoading(false);
            });
    }, [navigate, type]);

    const handleLogout = () => {
        AuthService.logout();
        navigate("/login");
        window.location.reload();
    };

    if (loading) return (
        <div className="main-panel-container">
            <div className="loading-spinner">Ładowanie treści...</div>
        </div>
    );

    return (
        <div className="main-panel-container">
            <h1 className="main-logo">GrammarMaster</h1>
            <div className="list-container">
                <div className="list-header-row">
                    <div className="list-header">
                        <span className="context-icon">{context.icon}</span>
                        <h2>{context.title}</h2>
                    </div>

                    <Link to="/panel" className="btn-back">
                        ← Wróć do panelu głównego
                    </Link>
                </div>

                {error && <div className="error-message" style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

                <div className="lesson-list">
                    {items && items.length > 0 ? (
                        items.map((item) => (
                            <Link
                                key={item.id}
                                to={`${context.path}${item.id}`}
                                className={`lesson-card-item card-type-${type}`}
                            >
                                <div className="card-content">
                                    <p className="card-title"><strong>{item.title}</strong></p>
                                    {item.description && <p className="card-description">{item.description}</p>}
                                </div>
                                <span className="arrow">▶</span>
                            </Link>
                        ))
                    ) : (
                        <div className="empty-state">
                            <p>Obecnie nie mamy żadnych materiałów w kategorii: {type}.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ListsPage;
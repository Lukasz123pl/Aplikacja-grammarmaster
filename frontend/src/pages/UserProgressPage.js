import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import GrammarService from '../services/grammar.service';
import AuthService from '../services/auth.service';

const UserProgressPage = () => {
    const [progressData, setProgressData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [message, setMessage] = useState('');

    const currentUser = AuthService.getCurrentUser();
    const userEmail = currentUser?.email || 'Użytkowniku';

    useEffect(() => {
        document.title = "Moje postępy | GrammarMaster";
        window.scrollTo(0, 0);

        const fetchProgress = async () => {
            try {
                const response = await GrammarService.getUserProgress();

                const sortedData = response.data.sort((a, b) =>
                    new Date(b.createdAt) - new Date(a.createdAt)
                );

                setProgressData(sortedData);
                setIsLoading(false);
            } catch (error) {
                setMessage("Nie udało się pobrać danych postępów. Spróbuj ponownie później.");
                setIsLoading(false);
                console.error("Błąd pobierania postępów:", error);
            }
        };

        fetchProgress();
    }, []);

    const getScoreColor = (score) => {
        if (score >= 80) return '#28a745';
        if (score >= 50) return '#ffc107';
        return '#dc3545';
    };

    if (isLoading) {
        return (
            <div className="main-panel-container">
                <h1 className="main-logo">GrammarMaster</h1>
                <div className="panel-box">
                    <div className="loading-spinner" style={{ textAlign: 'center', padding: '50px' }}>
                        Ładowanie Twoich osiągnięć...
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="main-panel-container">
            <h1 className="main-logo">GrammarMaster</h1>
            <Link to="/panel" className="logout-btn-outside" style={{ textDecoration: 'none' }}>
                ← Powrót do panelu
            </Link>

            <div className="panel-box">
                <h2 className="welcome-message">Twoje postępy</h2>
                <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>Oto historia Twojej nauki:</p>

                {message && <div className="error-message" style={{ textAlign: 'center', color: 'red', marginBottom: '15px' }}>{message}</div>}

                {progressData.length === 0 ? (
                    <div className="empty-state" style={{ textAlign: 'center', padding: '40px' }}>
                        <p style={{ fontStyle: 'italic', color: '#888' }}>
                            Nie znaleziono jeszcze żadnych ukończonych zadań.
                        </p>
                        <Link to="/lessons" className="btn-first-lesson" style={{ display: 'inline-block', marginTop: '20px' }}>
                            Zacznij pierwszą lekcję
                        </Link>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="progress-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid #f0e6d2', textAlign: 'left' }}>
                                    <th style={{ padding: '12px' }}>Data i godzina</th>
                                    <th style={{ padding: '12px' }}>Lekcja</th>
                                    <th style={{ padding: '12px' }}>Typ</th>
                                    <th style={{ padding: '12px' }}>Wynik</th>
                                </tr>
                            </thead>
                            <tbody>
                                {progressData.map((result, index) => (
                                    <tr key={result.id || index} style={{ borderBottom: '1px solid #eee' }}>
                                        <td style={{ padding: '12px', fontSize: '0.9rem' }}>
                                            {new Date(result.createdAt).toLocaleString()}
                                        </td>
                                        <td style={{ padding: '12px' }}>
                                            {/* Wyświetlamy tytuł z dołączonego modelu Lesson */}
                                            <strong>{result.lesson?.title || "Zadanie usunięte"}</strong>
                                            <br />
                                            <small style={{ color: '#999' }}>{result.lesson?.category}</small>
                                        </td>
                                        <td style={{ padding: '12px' }}>
                                            <span style={{
                                                fontSize: '0.75rem',
                                                padding: '2px 8px',
                                                borderRadius: '10px',
                                                fontWeight: 'bold',
                                                backgroundColor: result.type === 'QUIZ' ? '#e3f2fd' : '#f3e5f5',
                                                color: result.type === 'QUIZ' ? '#1976d2' : '#7b1fa2'
                                            }}>
                                                {result.type}
                                            </span>
                                        </td>
                                        <td style={{ padding: '12px', fontWeight: 'bold', color: getScoreColor(result.score) }}>
                                            {result.score}%
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                <div style={{ marginTop: '30px', textAlign: 'center' }}>
                    <Link to="/lessons" className="btn-secondary">Kontynuuj naukę</Link>
                </div>
            </div>
        </div>
    );
};

export default UserProgressPage;
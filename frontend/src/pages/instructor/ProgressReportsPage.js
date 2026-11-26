import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DataService from '../../services/data.service';

const ProgressReportsPage = () => {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        document.title = "Raporty postępów";
    }, []);

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = () => {
        setLoading(true);
        DataService.getAllProgressReports()
            .then(response => {
                setReports(Array.isArray(response.data) ? response.data : []);
                setLoading(false);
                setError(null);
            })
            .catch(err => {
                console.error("Błąd pobierania:", err);
                setError("Nie udało się pobrać raportów postępów z bazy.");
                setLoading(false);
            });
    };

    const filteredReports = reports.filter(report => {
        const name = (report.username || report.user?.username || "").toLowerCase();
        const lesson = (report.lesson?.title || report.lessonName || report.taskName || "").toLowerCase();
        return name.includes(searchTerm.toLowerCase()) || lesson.includes(searchTerm.toLowerCase());
    });

    return (
        <div className="app-container">
            <h1 className="main-logo">GrammarMaster</h1>

            <div className="instructor-nav-row">
                <Link to="/instructor/dashboard" className="btn-back">
                    ← Powrót do panelu instruktora
                </Link>
            </div>

            <div className="panel-box" style={{ maxWidth: '1000px' }}>
                <h2 className="welcome-message" style={{ textAlign: 'center', marginBottom: '25px' }}>
                    Raport postępów uczniów
                </h2>

                <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'center' }}>
                    <input
                        type="text"
                        placeholder="Szukaj ucznia lub lekcji..."
                        className="admin-input"
                        style={{ maxWidth: '400px' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {loading && <div style={{ textAlign: 'center', padding: '20px' }} className="card-description">Ładowanie danych...</div>}

                {error && (
                    <div className="feedback-exercise incorrect" style={{ textAlign: 'center', marginBottom: '20px' }}>
                        {error}
                    </div>
                )}

                {!loading && (
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--color-accent-bg)' }}>
                                    <th style={{ padding: '15px 10px', color: 'var(--color-section-header)' }}>Data i godzina</th>
                                    <th style={{ padding: '15px 10px', color: 'var(--color-section-header)' }}>Użytkownik</th>
                                    <th style={{ padding: '15px 10px', color: 'var(--color-section-header)' }}>Lekcja</th>
                                    <th style={{ padding: '15px 10px', color: 'var(--color-section-header)' }}>Typ</th>
                                    <th style={{ padding: '15px 10px', color: 'var(--color-section-header)' }}>Wynik</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredReports.length > 0 ? filteredReports.map((report, index) => (
                                    <tr key={index} style={{ borderBottom: '1px solid var(--color-accent-bg)' }}>
                                        <td style={{ padding: '15px 10px' }}>
                                            {report.createdAt
                                                ? new Date(report.createdAt).toLocaleString('pl-PL')
                                                : "Brak daty"}
                                        </td>
                                        <td style={{ padding: '15px 10px', fontWeight: 'bold', color: 'var(--color-secondary)' }}>
                                            {report.user?.username || report.username || "Uczeń"}
                                        </td>
                                        <td style={{ padding: '15px 10px', fontWeight: 'bold' }}>
                                            {report.lesson?.title || report.lessonName || "Lekcja"}
                                        </td>
                                        <td style={{ padding: '15px 10px' }}>
                                            <span style={{
                                                backgroundColor: 'var(--color-accent-bg)',
                                                color: 'var(--color-primary)',
                                                padding: '4px 12px',
                                                borderRadius: '15px',
                                                fontSize: '0.75rem',
                                                fontWeight: 'bold'
                                            }}>
                                                {report.type || "QUIZ"}
                                            </span>
                                        </td>
                                        <td style={{
                                            padding: '15px 10px',
                                            fontWeight: 'bold',
                                            fontSize: '1.1rem',
                                            color: (report.score < 50 ? 'var(--color-link-error)' : 'var(--color-success)')
                                        }}>
                                            {report.score}%
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="5" style={{ textAlign: 'center', padding: '40px' }} className="card-description">
                                            Brak dostępnych raportów spełniających kryteria.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProgressReportsPage;
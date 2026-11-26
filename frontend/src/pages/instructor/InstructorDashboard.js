import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from "../../services/auth.service";

const InstructorDashboard = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = "Panel instruktora";
    }, []);

    const handleLogout = () => {
        AuthService.logout();
        navigate("/login");
    };

    return (
        <div className="main-panel-container">
            <h1 className="main-logo">GrammarMaster</h1>

            <div className="instructor-nav-row">
                <Link to="/panel" className="btn-back">
                    ← Panel główny
                </Link>
            </div>

            <div className="panel-box">
                <h2 className="welcome-message">Panel instruktora</h2>

                <Link to="/instructor/manage/lessons" className="panel-card">
                    <div className="card-info">
                        <h3 className="card-title">Zarządzaj lekcjami</h3>
                        <p className="card-description">Dodawaj, edytuj i usuwaj teorię (lekcje).</p>
                    </div>
                    <span className="arrow">►</span>
                </Link>

                <Link to="/instructor/manage/lessons?mode=exercise" className="panel-card">
                    <div className="card-info">
                        <h3 className="card-title">Zarządzaj pytaniami z ćwiczeń</h3>
                        <p className="card-description">Edycja zadań na luki (ćwiczenia).</p>
                    </div>
                    <span className="arrow">►</span>
                </Link>

                <Link to="/instructor/manage/lessons?mode=quiz" className="panel-card">
                    <div className="card-info">
                        <h3 className="card-title">Zarządzaj pytaniami z quizu</h3>
                        <p className="card-description">Edycja pytań jednokrotnego wyboru (quizy).</p>
                    </div>
                    <span className="arrow">►</span>
                </Link>

                <Link to="/instructor/reports" className="panel-card">
                    <div className="card-info">
                        <h3 className="card-title">Raporty postępów</h3>
                        <p className="card-description">Statystyki uczniów.</p>
                    </div>
                    <span className="arrow">►</span>
                </Link>
            </div>
        </div>
    );
};

export default InstructorDashboard;
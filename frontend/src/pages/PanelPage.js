import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthService from '../services/auth.service';

const PanelPage = () => {
    const navigate = useNavigate();
    const currentUser = AuthService.getCurrentUser();

    const isAdmin = currentUser?.roles.includes("ROLE_ADMIN");
    const isInstructor = currentUser?.roles.includes("ROLE_INSTRUCTOR");
    const isRegularUser = !isAdmin && !isInstructor;

    useEffect(() => {
        document.title = "Panel użytkownika";
        if (!currentUser) {
            navigate("/login");
        }
    }, [currentUser, navigate]);

    const handleLogout = () => {
        AuthService.logout();
        navigate("/login");
        window.location.reload();
    };

    return (
        <div className="main-panel-container">
            <h1 className="main-logo">GrammarMaster</h1>

            <Link
                onClick={handleLogout}
                className="logout-btn-outside"
                to="#"
            >
                Wyloguj się
            </Link>

            <div className="panel-box">
                <h2 className="welcome-message">Witaj {currentUser?.username || "użytkowniku"}!</h2>

                {isAdmin && (
                    <div className="panel-card" onClick={() => navigate("/admin/dashboard")}>
                        <h3>Panel administratora</h3>
                        <p>Zarządzaj użytkownikami i ich uprawnieniami.</p>
                        <span className="arrow">►</span>
                    </div>
                )}

                {isInstructor && (
                    <div className="panel-card" onClick={() => navigate("/instructor/dashboard")}>
                        <h3>Panel instruktora</h3>
                        <p>Zarządzaj lekcjami i zadaniami.</p>
                        <span className="arrow">►</span>
                    </div>
                )}

                {isRegularUser && (
                    <>
                        <div className="panel-card" onClick={() => navigate("/lessons")}>
                            <h3>Lekcje</h3>
                            <p>Przeglądaj materiały teoretyczne i wyjaśnienia.</p>
                            <span className="arrow">►</span>
                        </div>

                        <div className="panel-card" onClick={() => navigate("/exercises")}>
                            <h3>Ćwiczenia</h3>
                            <p>Rozwiązuj zadania na uzupełnianie luk i tłumaczenie.</p>
                            <span className="arrow">►</span>
                        </div>

                        <div className="panel-card" onClick={() => navigate("/quizzes")}>
                            <h3>Quizy</h3>
                            <p>Sprawdź swoją wiedzę w testach jednokrotnego wyboru.</p>
                            <span className="arrow">►</span>
                        </div>

                        <div className="panel-card" onClick={() => navigate("/progress")}>
                            <h3>Moje postępy</h3>
                            <p>Zobacz historię wyników z quizów.</p>
                            <span className="arrow">►</span>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default PanelPage;
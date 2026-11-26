import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from "../../services/auth.service";

const AdminDashboard = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = "Panel administratora";

        const user = AuthService.getCurrentUser();
        if (!user || !user.roles.includes("ROLE_ADMIN")) {
            navigate("/login");
        }
    }, [navigate]);

    const handleLogout = () => {
        AuthService.logout();
        navigate("/login");
        window.location.reload();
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
                <h2 className="welcome-message">Witaj administratorze!</h2>
                <p>Masz pełne uprawnienia do zarządzania systemem.</p>
                <Link to="/admin/users" className="panel-card">
                    <div className="card-title">
                        <h3 className="card-title">Zarządzanie użytkownikami</h3>
                        <p className="card-description">Usuwaj oraz modyfikuj użytkowników i ich role.</p>
                    </div>
                    <span className="arrow">►</span>
                </Link>
            </div>
        </div>
    );
};

export default AdminDashboard;
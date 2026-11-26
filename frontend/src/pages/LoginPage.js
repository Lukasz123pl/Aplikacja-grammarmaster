import React, { useState, useEffect } from 'react';
import AuthService from '../services/auth.service';
import { useNavigate, Link } from 'react-router-dom';

const LoginPage = () => {
    useEffect(() => {
        document.title = "Logowanie";
    }, []);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        setMessage('');

        AuthService.login(email, password).then(
            () => {
                navigate("/panel");
                window.location.reload();
            },
            (error) => {
                const resMessage =
                    (error.response &&
                        error.response.data &&
                        error.response.data.message) ||
                    error.message ||
                    error.toString();
                setMessage(resMessage || "Błąd logowania.");
            }
        );
    };

    return (
        <div className="main-panel-container">

            <h1 className="main-logo">GrammarMaster</h1>

            <div className="panel-box auth-box">
                <h2>Zaloguj się</h2>

                <form onSubmit={handleLogin}>
                    <input
                        type="email"
                        placeholder="E-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Hasło"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn-primary">Zaloguj się</button>
                    {message && <div className="error-message">{message}</div>}
                </form>

                <p>Nie masz konta? <Link to="/register">Zarejestruj się</Link></p>
            </div>
        </div>
    );
};

export default LoginPage;
import React, { useState, useEffect } from 'react';
import AuthService from '../services/auth.service';
import { useNavigate, Link } from 'react-router-dom';

const RegisterPage = () => {
    useEffect(() => {
        document.title = "Rejestracja";
    }, []);

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirm, setPasswordConfirm] = useState('');
    const [message, setMessage] = useState('');
    const [successful, setSuccessful] = useState(false);
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        setMessage('');
        setSuccessful(false);

        if (password !== passwordConfirm) {
            setMessage("Hasła nie są identyczne!");
            return;
        }

        AuthService.register(username, email, password).then(
            (response) => {
                setMessage("Rejestracja zakończona sukcesem! Sprawdź e-mail i kliknij w link aktywacyjny.");
                setSuccessful(true);
            },
            (error) => {
                const resMessage =
                    (error.response &&
                        error.response.data &&
                        error.response.data.message) ||
                    error.message ||
                    error.toString();
                setMessage(resMessage || "Błąd rejestracji.");
                setSuccessful(false);
            }
        );
    };

    return (
        <div className="main-panel-container">
            <h1 className="main-logo">GrammarMaster</h1>
            <div className="panel-box auth-box">
                <h2>Zarejestruj się</h2>
                <form onSubmit={handleRegister}>
                    <input
                        type="text"
                        placeholder="Nazwa użytkownika"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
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
                    <input
                        type="password"
                        placeholder="Potwierdź hasło"
                        value={passwordConfirm}
                        onChange={(e) => setPasswordConfirm(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn-primary">Zarejestruj się</button>

                    {message && (
                        <div className={`message-box ${successful ? 'success' : 'error'}`}>
                            {message}
                        </div>
                    )}
                </form>
                <p>Masz już konto? <Link to="/login">Zaloguj się</Link></p>
            </div>
        </div>
    );
};

export default RegisterPage;
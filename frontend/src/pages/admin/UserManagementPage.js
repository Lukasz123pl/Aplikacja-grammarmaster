import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import DataService from '../../services/data.service';
import AuthService from '../../services/auth.service';

const UserManagementPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [message, setMessage] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [editingUserId, setEditingUserId] = useState(null);
    const [editData, setEditData] = useState({ username: '', roles: [] });

    const navigate = useNavigate();
    const currentUser = AuthService.getCurrentUser();

    useEffect(() => {
        document.title = "Zarządzanie użytkownikami";
        fetchUsers();
    }, []);

    const fetchUsers = () => {
        setLoading(true);
        DataService.getAllUsers()
            .then(response => {
                setUsers(response.data);
                setLoading(false);
            })
            .catch(() => {
                setError("Nie udało się pobrać listy użytkowników.");
                setLoading(false);
            });
    };

    const handleEditClick = (user) => {
        setMessage('');
        setError(null);
        setEditingUserId(user.id);
        setEditData({
            username: user.username,
            roles: user.roles.map(r => r.name.toLowerCase())
        });
    };

    const handleSaveEdit = (userId) => {
        DataService.adminUpdateUser(userId, editData)
            .then(() => {
                setMessage("Dane użytkownika zostały pomyślnie zaktualizowane.");
                if (userId === currentUser.id) {
                    const updatedUser = { ...currentUser, username: editData.username };
                    localStorage.setItem("user", JSON.stringify(updatedUser));
                }
                setError(null);
                setEditingUserId(null);
                fetchUsers();
            })
            .catch(err => {
                const serverMessage = err.response?.data?.message;
                setError(serverMessage?.includes("Validation error")
                    ? "Nie można zapisać: Ta nazwa użytkownika jest już zajęta."
                    : "Wystąpił problem z zapisem danych.");
                setMessage('');
            });
    };

    const handleDeleteUser = (userId, username) => {
        if (window.confirm(`Czy na pewno chcesz usunąć: ${username}?`)) {
            DataService.adminDeleteUser(userId)
                .then(() => {
                    setMessage(`Usunięto użytkownika ${username}.`);
                    setError(null);
                    fetchUsers();
                })
                .catch(() => setError("Nie udało się usunąć użytkownika."));
        }
    };

    const filteredUsers = users.filter(user =>
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div className="text-center mt-5">Ładowanie użytkowników...</div>;

    return (
        <div className="admin-page-container">
            <h1 className="main-logo">GrammarMaster</h1>

            <div className="instructor-nav-row">
                <Link to="/admin/dashboard" className="btn-back">
                    ← Panel administratora
                </Link>
            </div>

            <div className="panel-box" style={{ maxWidth: '1150px', margin: '0 auto' }}>
                <h2 className="welcome-message">Zarządzanie użytkownikami</h2>

                <div className="search-container">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Szukaj użytkownika..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    {searchTerm && (
                        <button className="search-clear-btn" onClick={() => setSearchTerm('')}>×</button>
                    )}
                </div>

                {message && <div className="feedback-exercise correct" style={{ marginBottom: '15px' }}>{message}</div>}
                {error && <div className="feedback-exercise incorrect" style={{ marginBottom: '15px' }}>{error}</div>}

                <div className="user-management-table-container">
                    <table className="user-table">
                        <thead>
                            <tr>
                                <th>Nazwa Użytkownika</th>
                                <th>E-mail</th>
                                <th>Role</th>
                                <th>Akcje</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map(user => (
                                <tr key={user.id}>
                                    <td>
                                        {editingUserId === user.id ? (
                                            <input
                                                className="admin-input"
                                                value={editData.username}
                                                onChange={(e) => setEditData({ ...editData, username: e.target.value })}
                                            />
                                        ) : (
                                            <strong style={{ wordBreak: 'break-all' }}>
                                                {user.username} {currentUser.id === user.id && <small style={{ color: '#999' }}> (Ty)</small>}
                                            </strong>
                                        )}
                                    </td>
                                    <td style={{ wordBreak: 'break-all' }}>{user.email}</td>
                                    <td>
                                        {editingUserId === user.id ? (
                                            currentUser.id === user.id ? (
                                                <span className="info-text-small">Zablokowana zmiana własnej roli</span>
                                            ) : (
                                                <select
                                                    className="admin-input"
                                                    value={editData.roles[0]}
                                                    onChange={(e) => setEditData({ ...editData, roles: [e.target.value] })}
                                                >
                                                    <option value="user">user</option>
                                                    <option value="instructor">instructor</option>
                                                    <option value="admin">admin</option>
                                                </select>
                                            )
                                        ) : (
                                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                                                {user.roles.map(r => (
                                                    <span key={r.id} className="role-badge">
                                                        {r.name.replace('ROLE_', '').toLowerCase()}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            {editingUserId === user.id ? (
                                                <>
                                                    <button className="btn-save-mini" onClick={() => handleSaveEdit(user.id)}>Zapisz</button>
                                                    <button className="btn-cancel-mini" onClick={() => setEditingUserId(null)}>Anuluj</button>
                                                </>
                                            ) : (
                                                <>
                                                    <button className="btn-edit-mini" onClick={() => handleEditClick(user)}>Edytuj</button>
                                                    {currentUser.id !== user.id && (
                                                        <button className="btn-delete-mini" onClick={() => handleDeleteUser(user.id, user.username)}>Usuń</button>
                                                    )}
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {filteredUsers.length === 0 && (
                        <div className="text-center mt-3 color-gray">Nie znaleziono użytkowników.</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserManagementPage;
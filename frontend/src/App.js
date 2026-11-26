import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AuthService from "./services/auth.service";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import PanelPage from "./pages/PanelPage";
import ListsPage from "./pages/ListsPage";
import LessonDetailsPage from "./pages/LessonDetailsPage";
import ExercisePage from "./pages/ExercisePage";
import QuizPage from "./pages/QuizPage";
import QuizResultPage from "./pages/QuizResultPage";
import UserProgressPage from "./pages/UserProgressPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import UserManagementPage from "./pages/admin/UserManagementPage";
import InstructorDashboard from "./pages/instructor/InstructorDashboard";
import ProgressReportsPage from "./pages/instructor/ProgressReportsPage";
import ManageLessonsPage from "./pages/instructor/ManageLessonsPage";
import EditLessonPage from "./pages/instructor/EditLessonPage";
import ManageQuestionsPage from "./pages/instructor/ManageQuestionsPage";
import QuestionFormPage from "./pages/instructor/QuestionFormPage";

const App = () => {
    const [currentUser, setCurrentUser] = useState(undefined);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const user = AuthService.getCurrentUser();
        if (user) {
            setCurrentUser(user);
        }
        setLoading(false);
    }, []);

    const ProtectedRoute = ({ children, allowedRoles }) => {
        if (loading) {
            return <div className="loading-screen">Inicjalizacja aplikacji...</div>;
        }

        if (!currentUser) {
            return <Navigate to="/login" replace />;
        }

        if (allowedRoles && allowedRoles.length > 0) {
            const hasRequiredRole = allowedRoles.some(role => currentUser.roles?.includes(role));
            if (!hasRequiredRole) {
                return <Navigate to="/panel" replace />;
            }
        }

        return children;
    };

    const STUDENT_ROLES = ["ROLE_USER"];
    const INSTRUCTOR_ROLES = ["ROLE_INSTRUCTOR"];
    const ADMIN_ROLES = ["ROLE_ADMIN"];

    return (
        <Router>
            <div className="app-container">
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />

                    <Route path="/panel" element={<ProtectedRoute><PanelPage /></ProtectedRoute>} />

                    <Route path="/lessons" element={<ProtectedRoute allowedRoles={STUDENT_ROLES}><ListsPage type="lekcje" /></ProtectedRoute>} />
                    <Route path="/lesson/:lessonId" element={<ProtectedRoute allowedRoles={STUDENT_ROLES}><LessonDetailsPage /></ProtectedRoute>} />
                    <Route path="/exercises" element={<ProtectedRoute allowedRoles={STUDENT_ROLES}><ListsPage type="ćwiczenia" /></ProtectedRoute>} />
                    <Route path="/exercise/:lessonId" element={<ProtectedRoute allowedRoles={STUDENT_ROLES}><ExercisePage /></ProtectedRoute>} />
                    <Route path="/quizzes" element={<ProtectedRoute allowedRoles={STUDENT_ROLES}><ListsPage type="quizy" /></ProtectedRoute>} />
                    <Route path="/quiz/:lessonId" element={<ProtectedRoute allowedRoles={STUDENT_ROLES}><QuizPage /></ProtectedRoute>} />
                    <Route path="/quiz-result" element={<ProtectedRoute allowedRoles={STUDENT_ROLES}><QuizResultPage /></ProtectedRoute>} />
                    <Route path="/progress" element={<ProtectedRoute allowedRoles={STUDENT_ROLES}><UserProgressPage /></ProtectedRoute>} />

                    <Route path="/instructor/dashboard" element={<ProtectedRoute allowedRoles={INSTRUCTOR_ROLES}><InstructorDashboard /></ProtectedRoute>} />
                    <Route path="/instructor/manage/lessons" element={<ProtectedRoute allowedRoles={INSTRUCTOR_ROLES}><ManageLessonsPage /></ProtectedRoute>} />
                    <Route path="/instructor/add/lesson" element={<ProtectedRoute allowedRoles={INSTRUCTOR_ROLES}><EditLessonPage /></ProtectedRoute>} />
                    <Route path="/instructor/edit/lesson/:id" element={<ProtectedRoute allowedRoles={INSTRUCTOR_ROLES}><EditLessonPage /></ProtectedRoute>} />
                    <Route path="/instructor/manage/questions/:lessonId/:type" element={<ProtectedRoute allowedRoles={INSTRUCTOR_ROLES}><ManageQuestionsPage /></ProtectedRoute>} />
                    <Route path="/instructor/manage/questions/:lessonId/:type/add" element={<ProtectedRoute allowedRoles={INSTRUCTOR_ROLES}><QuestionFormPage /></ProtectedRoute>} />
                    <Route path="/instructor/manage/questions/:lessonId/:type/edit/:questionId" element={<ProtectedRoute allowedRoles={INSTRUCTOR_ROLES}><QuestionFormPage /></ProtectedRoute>} />
                    <Route path="/instructor/reports" element={<ProtectedRoute allowedRoles={INSTRUCTOR_ROLES}><ProgressReportsPage /></ProtectedRoute>} />

                    <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={ADMIN_ROLES}><AdminDashboard /></ProtectedRoute>} />
                    <Route path="/admin/users" element={<ProtectedRoute allowedRoles={ADMIN_ROLES}><UserManagementPage /></ProtectedRoute>} />

                    <Route path="/" element={<Navigate to="/panel" />} />
                    <Route path="*" element={<Navigate to={currentUser ? "/panel" : "/login"} replace />} />
                </Routes>
            </div>
        </Router>
    );
};

export default App;
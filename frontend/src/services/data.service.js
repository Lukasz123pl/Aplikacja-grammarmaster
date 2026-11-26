import axios from "axios";
import AuthService from "./auth.service";

const ADMIN_API_URL = "http://localhost:8080/api/test/admin/";
const CONTENT_API_URL = "http://localhost:8080/api/content/";

const authHeader = () => {
    const user = AuthService.getCurrentUser();
    if (user && user.accessToken) {
        return { "x-access-token": user.accessToken };
    }
    return {};
};

const getAllUsers = () => axios.get(ADMIN_API_URL + "users", { headers: authHeader() });
const adminDeleteUser = (userId) => axios.delete(ADMIN_API_URL + `users/${userId}`, { headers: authHeader() });
const adminUpdateUser = (userId, data) => axios.put(ADMIN_API_URL + `users/${userId}`, data, { headers: authHeader() });

const getAllLessons = () => {
    return axios.get(CONTENT_API_URL + "lessons", { headers: authHeader() });
};

const getLessonDetails = (lessonId) => {
    return axios.get(CONTENT_API_URL + `lessons/${lessonId}`, { headers: authHeader() });
};

const createLesson = (lessonData) => {
    return axios.post(CONTENT_API_URL + "lessons", lessonData, { headers: authHeader() });
};

const updateLesson = (id, data) => {
    return axios.put(CONTENT_API_URL + `lessons/${id}`, data, { headers: authHeader() });
};

const deleteLesson = (id) => {
    return axios.delete(CONTENT_API_URL + `lessons/${id}`, { headers: authHeader() });
};

const getQuestions = (lessonId, type) => {
    return axios.get(CONTENT_API_URL + `questions/${lessonId}/${type}`, { headers: authHeader() });
};

const createQuestion = (lessonId, questionData) => {
    return axios.post(CONTENT_API_URL + `lessons/${lessonId}/questions`, questionData, { headers: authHeader() });
};

const updateQuestion = (questionId, questionData) => {
    return axios.put(CONTENT_API_URL + `questions/${questionId}`, questionData, { headers: authHeader() });
};

const deleteQuestion = (questionId) => {
    return axios.delete(CONTENT_API_URL + `questions/${questionId}`, { headers: authHeader() });
};

const getUserProgress = () => {
    return axios.get(CONTENT_API_URL + "progress", { headers: authHeader() });
};

const getAllProgressReports = () => {
    return axios.get(CONTENT_API_URL + "all-progress", { headers: authHeader() });
};

const submitAnswers = (lessonId, type, answers) => {
    return axios.post(CONTENT_API_URL + "check", { lessonId, type, answers }, { headers: authHeader() });
};

const DataService = {
    getAllUsers,
    adminDeleteUser,
    adminUpdateUser,
    getAllLessons,
    getLessonDetails,
    createLesson,
    updateLesson,
    deleteLesson,
    getQuestions,
    createQuestion,
    updateQuestion,
    deleteQuestion,
    getUserProgress,
    getAllProgressReports,
    submitAnswers
};

export default DataService;
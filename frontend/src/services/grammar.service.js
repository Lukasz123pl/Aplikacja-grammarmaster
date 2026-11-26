import axios from "axios";
import AuthService from "./auth.service";

const API_URL = "http://localhost:8080/api/content/";

const authHeader = () => {
    const user = AuthService.getCurrentUser();
    if (user && user.accessToken) {
        return {
            "x-access-token": user.accessToken,
            "Authorization": 'Bearer ' + user.accessToken
        };
    }
    return {};
};

const getLessonsList = () => {
    return axios.get(API_URL + "lessons", { headers: authHeader() });
};

const getLessonDetails = (lessonId) => {
    return axios.get(`${API_URL}lessons/${lessonId}`, { headers: authHeader() });
};

const getQuestions = (lessonId, type) => {
    return axios.get(`${API_URL}questions/${lessonId}/${type}`, { headers: authHeader() });
};

const checkAnswers = (answers, lessonId, type) => {
    return axios.post(API_URL + "check", {
        answers,
        lessonId,
        type
    }, { headers: authHeader() });
};

const getUserProgress = () => {
    return axios.get(API_URL + "progress", { headers: authHeader() });
};

const GrammarService = {
    getLessonsList,
    getLessonDetails,
    getQuestions,
    checkAnswers,
    getUserProgress
};

export default GrammarService;
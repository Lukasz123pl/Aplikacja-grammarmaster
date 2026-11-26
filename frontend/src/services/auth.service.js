import axios from "axios";

const API_URL = "http://localhost:8080/api/auth/";

const register = (username, email, password) => {
  return axios.post(API_URL + "signup", {
    username,
    email,
    password,
  });
};

const login = (email, password) => {
  return axios
    .post(API_URL + "signin", {
      email,
      password,
    })
    .then((response) => {
      if (response.data.accessToken) {
        const userData = response.data;

        if (!userData.roles || userData.roles.length === 0) {
          userData.roles = ["ROLE_USER"];
        }

        localStorage.setItem("user", JSON.stringify(userData));
      }
      return response.data;
    });
};

const logout = () => {
  localStorage.removeItem("user");
};

const getCurrentUser = () => {
  const userStr = localStorage.getItem("user");
  if (userStr) {
    const user = JSON.parse(userStr);

    if (!user.roles) {
      user.roles = ["ROLE_USER"];
    } else if (!Array.isArray(user.roles)) {
      user.roles = [user.roles];
    }

    return user;
  }
  return null;
};

const AuthService = {
  register,
  login,
  logout,
  getCurrentUser,
};

export default AuthService;
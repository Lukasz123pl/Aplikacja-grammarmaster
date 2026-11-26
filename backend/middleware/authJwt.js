const jwt = require("jsonwebtoken");
const db = require("../models");
const User = db.user;

const verifyToken = (req, res, next) => {
    let token = req.headers["x-access-token"];

    if (!token) {
        return res.status(403).send({ message: "Brak tokena! Zaloguj się ponownie." });
    }

    jwt.verify(token, "super-tajny-klucz-dla-projektu", (err, decoded) => {
        if (err) {
            return res.status(401).send({ message: "Nieautoryzowany dostęp!" });
        }
        req.userId = decoded.id;
        next();
    });
};

const isAdmin = (req, res, next) => {
    User.findByPk(req.userId).then(user => {
        if (!user) {
            return res.status(404).send({ message: "Nie znaleziono użytkownika." });
        }

        user.getRoles().then(roles => {
            for (let i = 0; i < roles.length; i++) {
                const roleName = roles[i].name.toLowerCase();
                // Sprawdzamy czy nazwa to "admin" lub "role_admin"
                if (roleName === "admin" || roleName === "role_admin") {
                    next();
                    return;
                }
            }
            res.status(403).send({ message: "Wymagana rola Administratora!" });
        }).catch(err => {
            res.status(500).send({ message: "Błąd podczas pobierania ról." });
        });
    }).catch(err => {
        res.status(500).send({ message: "Błąd serwera podczas weryfikacji uprawnień." });
    });
};

const authJwt = {
    verifyToken: verifyToken,
    isAdmin: isAdmin
};

module.exports = authJwt;
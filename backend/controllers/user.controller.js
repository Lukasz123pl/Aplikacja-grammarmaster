const db = require("../models");
const User = db.user;
const Role = db.role;
const Result = db.result;
const Lesson = db.lesson;
const Op = db.Sequelize.Op;

// --- ZARZĄDZANIE UŻYTKOWNIKAMI (ADMIN) ---
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'username', 'email', 'createdAt'],
            include: [{
                model: db.role,
                as: 'roles',
                attributes: ['id', 'name'],
                through: { attributes: [] }
            }]
        });
        res.status(200).send(users || []);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateUser = async (req, res) => {
    try {
        const id = req.params.id;
        const { username, roles } = req.body;
        const user = await User.findByPk(id);
        if (!user) return res.status(404).send({ message: "Nie znaleziono użytkownika." });

        if (username) await user.update({ username });
        if (roles && roles.length > 0) {
            const foundRoles = await Role.findAll({ where: { name: { [Op.or]: roles } } });
            await user.setRoles(foundRoles);
        }
        res.status(200).send({ message: "Zaktualizowano pomyślnie!" });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        if (req.params.id == req.userId) return res.status(400).send({ message: "Nie możesz usunąć siebie!" });
        await User.destroy({ where: { id: req.params.id } });
        res.status(200).send({ message: "Usunięto użytkownika." });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// --- RAPORTY I POSTĘPY (KLUCZOWE DLA TABELI) ---

// 1. Wszystkie raporty (dla Instruktora)
exports.getAllProgressReports = async (req, res) => {
    try {
        const reports = await Result.findAll({
            include: [
                {
                    model: User,
                    as: "user", // Alias z Twojego index.js
                    attributes: ['username']
                },
                {
                    model: Lesson,
                    as: "lesson", // Alias z Twojego index.js
                    attributes: ['title']
                }
            ],
            order: [['createdAt', 'DESC']]
        });

        // Mapowanie danych, aby frontend otrzymał czytelne pola
        const formatted = reports.map(r => ({
            completionDate: r.createdAt,
            username: r.user ? r.user.username : "Uczeń",
            lessonName: r.lesson ? r.lesson.title : "Lekcja usunięta",
            type: r.type || "QUIZ",
            score: r.score
        }));

        res.status(200).send(formatted);
    } catch (error) {
        res.status(500).send({ message: "Błąd bazy: " + error.message });
    }
};

// 2. Postępy tylko zalogowanego użytkownika (dla Ucznia)
exports.getUserProgress = async (req, res) => {
    try {
        const progress = await Result.findAll({
            where: { userId: req.userId },
            include: [{ model: Lesson, as: "lesson", attributes: ['title'] }],
            order: [['createdAt', 'DESC']]
        });
        res.status(200).send(progress);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
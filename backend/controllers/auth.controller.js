const db = require("../models");
const User = db.user;
const Role = db.role;
const Op = db.Sequelize.Op;
const EmailService = require("../services/email.service");
const crypto = require("crypto");

const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const JWT_SECRET = process.env.JWT_SECRET || "super-tajny-klucz-dla-projektu";

// --- FUNKCJA REJESTRACJI (signUp) ---
exports.signUp = async (req, res) => {
    try {
        const existingEmail = await User.findOne({ where: { email: req.body.email } });
        if (existingEmail) {
            return res.status(400).send({ message: "Błąd! Podany adres email jest już zajęty." });
        }

        if (req.body.username) {
            const existingUsername = await User.findOne({ where: { username: req.body.username } });
            if (existingUsername) {
                return res.status(400).send({ message: "Błąd! Ta nazwa użytkownika jest już zajęta." });
            }
        }

        const vToken = crypto.randomBytes(32).toString("hex");

        const user = await User.create({
            email: req.body.email,
            username: req.body.username || req.body.email.split('@')[0],
            password: bcrypt.hashSync(req.body.password, 8),
            isVerified: false,
            verificationToken: vToken
        });

        if (req.body.roles) {
            const roles = await Role.findAll({
                where: { name: { [Op.or]: req.body.roles } }
            });
            await user.setRoles(roles);
        } else {
            await user.setRoles([1]);
        }

        try {
            await EmailService.sendWelcomeEmail(user.email, user.username, vToken);
        } catch (mailError) {
            console.error("Błąd wysyłki:", mailError);
        }

        res.status(201).send({
            message: "Rejestracja udana! Kliknij w link wysłany na Twój e-mail, aby aktywować konto."
        });

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// --- FUNKCJA: WERYFIKACJA KONTA (verifyUser) ---
exports.verifyUser = async (req, res) => {
    try {
        const token = req.query.token;
        const user = await User.findOne({ where: { verificationToken: token } });

        if (!user) {
            return res.status(404).send(`
                <html>
                    <head><title>Błąd weryfikacji | GrammarMaster</title></head>
                    <body style="font-family: Arial, sans-serif; text-align: center; padding-top: 50px;">
                        <h1 style="color: #dc3545;">Błąd weryfikacji</h1>
                        <p>Link jest nieprawidłowy lub wygasł.</p>
                    </body>
                </html>
            `);
        }

        user.isVerified = true;
        user.verificationToken = null;
        await user.save();

        res.send(`
            <!DOCTYPE html>
            <html lang="pl">
            <head>
                <meta charset="UTF-8">
                <title>Konto aktywowane | GrammarMaster</title>
                <style>
                    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; text-align: center; padding-top: 100px; background-color: #f8f9fa; }
                    .card { background: white; padding: 40px; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); display: inline-block; }
                    h1 { color: #4a3aff; }
                    p { color: #555; font-size: 1.1em; }
                    .btn { background-color: #4a3aff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block; margin-top: 20px; }
                </style>
            </head>
            <body>
                <div class="card">
                    <h1>✔️ Konto aktywowane!</h1>
                    <p>Twoje konto w <strong>GrammarMaster</strong> jest już aktywne.</p>
                    <p>Możesz teraz zamknąć to okno i zalogować się w aplikacji.</p>
                    <a href="http://localhost:3000/login" class="btn">Przejdź do logowania</a>
                </div>
            </body>
            </html>
        `);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// --- FUNKCJA LOGOWANIA (signIn) ---
exports.signIn = async (req, res) => {
    try {
        const user = await User.findOne({
            where: { email: req.body.email },
            include: Role
        });

        if (!user) {
            return res.status(404).send({ message: "Użytkownik nie został znaleziony." });
        }

        if (!user.isVerified) {
            return res.status(401).send({
                message: "Twoje konto nie zostało jeszcze aktywowane. Sprawdź e-mail i kliknij w link aktywacyjny."
            });
        }

        const passwordIsValid = bcrypt.compareSync(req.body.password, user.password);
        if (!passwordIsValid) {
            return res.status(401).send({ accessToken: null, message: "Nieprawidłowe hasło!" });
        }

        let authorities = [];
        for (let i = 0; i < user.roles.length; i++) {
            authorities.push("ROLE_" + user.roles[i].name.toUpperCase());
        }

        const token = jwt.sign({ id: user.id, roles: authorities }, JWT_SECRET, {
            expiresIn: 86400
        });

        res.status(200).send({
            id: user.id,
            username: user.username,
            email: user.email,
            roles: authorities,
            accessToken: token
        });

    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
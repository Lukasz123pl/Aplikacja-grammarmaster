const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const mysql = require("mysql2/promise");
const db = require("./models");
const dbConfig = require("./config/db.config.js");

const app = express();

const corsOptions = {
    origin: "http://localhost:3000"
};
app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const seedRoles = require("./seeders/role.seeder");
const seedUsers = require("./seeders/user.seeder");
const seedLessons = require("./seeders/lesson.seeder");

async function initApp() {
    try {
        console.log("⏳ Sprawdzanie konfiguracji bazy danych...");

        const connection = await mysql.createConnection({
            host: dbConfig.HOST,
            user: dbConfig.USER,
            password: dbConfig.PASSWORD
        });
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbConfig.DB}\`;`);
        await connection.end();

        await db.sequelize.sync({ alter: true });
        console.log("✔️ Połączenie stabilne. Tabele są gotowe.");

        const roleCount = await db.role.count();
        if (roleCount === 0) {
            console.log("⏳ Wykryto pustą bazę. Uruchamiam zasilanie danymi początkowymi...");
            await seedRoles();
            await seedUsers();
            await seedLessons();
            console.log("✅ Dane startowe zostały załadowane.");
        } else {
            console.log("ℹ️ Baza zawiera już dane. Pomijam seedowanie (dane są bezpieczne).");
        }

        const PORT = process.env.PORT || 8080;
        app.listen(PORT, () => {
            console.log(`✨ Serwer GrammarMaster działa na porcie ${PORT}.`);
        });

    } catch (err) {
        console.error("❌ Błąd inicjalizacji:");
        console.error(err.message);
    }
}

app.get("/", (req, res) => {
    res.json({ message: "GrammarMaster API is running." });
});

require('./routes/auth.routes')(app);
require('./routes/grammar.routes')(app);
require("./routes/user.routes")(app);

initApp();
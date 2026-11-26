const dbConfig = require('../config/db.config.js');
const Sequelize = require('sequelize');

const sequelize = new Sequelize(
    dbConfig.DB,
    dbConfig.USER,
    dbConfig.PASSWORD,
    {
        host: dbConfig.HOST,
        port: dbConfig.port,
        dialect: dbConfig.dialect,
        pool: dbConfig.pool,
        logging: false
    }
);

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.user = require("./user.model.js")(sequelize, Sequelize);
db.role = require("./role.model.js")(sequelize, Sequelize);
db.lesson = require("./lesson.model.js")(sequelize, Sequelize);
db.question = require("./question.model.js")(sequelize, Sequelize);
db.result = require("./result.model.js")(sequelize, Sequelize);

db.role.belongsToMany(db.user, {
    through: "user_roles",
    foreignKey: "roleId",
    otherKey: "userId"
});
db.user.belongsToMany(db.role, {
    through: "user_roles",
    foreignKey: "userId",
    otherKey: "roleId"
});

db.lesson.hasMany(db.question, {
    as: "questions",
    foreignKey: 'lessonId',
    onDelete: 'CASCADE'
});
db.question.belongsTo(db.lesson, {
    foreignKey: 'lessonId',
    as: "lesson",
});

db.user.hasMany(db.result, {
    as: "results",
    foreignKey: 'userId',
    onDelete: 'CASCADE'
});
db.result.belongsTo(db.user, {
    foreignKey: 'userId',
    as: "user",
});

db.lesson.hasMany(db.result, {
    as: "results",
    foreignKey: 'lessonId',
    onDelete: 'CASCADE'
});
db.result.belongsTo(db.lesson, {
    foreignKey: 'lessonId',
    as: "lesson",
});

db.ROLES = ["user", "admin", "instructor"];

module.exports = db;
module.exports = (sequelize, Sequelize) => {
    const Lesson = sequelize.define("Lesson", {
        title: {
            type: Sequelize.STRING,
            allowNull: false,
            unique: true,
        },
        description: {
            type: Sequelize.STRING,
            allowNull: true,
        },
        content_usage: {
            type: Sequelize.TEXT,
            allowNull: true,
        },
        content_structure: {
            type: Sequelize.TEXT,
            allowNull: true,
        },
        content_examples: {
            type: Sequelize.TEXT,
            allowNull: true,
        }
    }, {
        tableName: 'lessons'
    });

    return Lesson;
};
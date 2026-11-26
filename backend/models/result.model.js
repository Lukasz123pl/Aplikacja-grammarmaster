module.exports = (sequelize, Sequelize) => {
    const Result = sequelize.define("results", {
        score: {
            type: Sequelize.INTEGER,
            allowNull: false
        },
        maxScore: {
            type: Sequelize.INTEGER,
            allowNull: false
        },
        completedAt: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW
        },
        type: {
            type: Sequelize.STRING,
            allowNull: false
        }
    });

    return Result;
};
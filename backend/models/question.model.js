module.exports = (sequelize, Sequelize) => {
    const Question = sequelize.define("Question", {
        question_text: {
            type: Sequelize.TEXT,
            allowNull: false,
        },
        type: {
            type: Sequelize.ENUM('exercise', 'quiz'),
            defaultValue: 'exercise'
        },
        options: {
            type: Sequelize.JSON,
            allowNull: true,
            get() {
                const rawValue = this.getDataValue('options');
                return rawValue ? (typeof rawValue === 'string' ? JSON.parse(rawValue) : rawValue) : null;
            }
        },
        correct_answer: {
            type: Sequelize.STRING,
            allowNull: false,
        }
    }, {
        tableName: 'questions'
    });

    return Question;
};
const db = require("../models");
const Lesson = db.lesson;
const Question = db.question;
const Result = db.result;
const User = db.user;
const { Op } = require('sequelize');

// --- 1. ZARZĄDZANIE LEKCJAMI ---
exports.createLesson = async (req, res) => {
    try {
        const lesson = await Lesson.create({
            title: req.body.title,
            description: req.body.description,
            content_usage: req.body.content_usage,
            content_structure: req.body.content_structure,
            content_examples: req.body.content_examples
        });
        res.status(201).send(lesson);
    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError' || error.name === 'SequelizeValidationError') {
            return res.status(400).send({ message: "Lekcja o tym tytule już istnieje!" });
        }
        res.status(500).send({ message: error.message });
    }
};

exports.updateLesson = async (req, res) => {
    try {
        const id = req.params.lessonId;
        const updateData = {
            title: req.body.title,
            description: req.body.description,
            content_usage: req.body.content_usage,
            content_structure: req.body.content_structure,
            content_examples: req.body.content_examples
        };

        const [updated] = await Lesson.update(updateData, { where: { id: id } });

        if (updated) {
            const updatedLesson = await Lesson.findByPk(id);
            return res.status(200).send(updatedLesson);
        }
        res.status(404).send({ message: "Nie znaleziono lekcji do zaktualizowania." });
    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError' || error.name === 'SequelizeValidationError') {
            return res.status(400).send({ message: "Lekcja o tym tytule już istnieje!" });
        }
        res.status(500).send({ message: error.message });
    }
};

exports.deleteLesson = async (req, res) => {
    try {
        await Lesson.destroy({ where: { id: req.params.lessonId } });
        res.status(200).send({ message: "Lekcja usunięta pomyślnie." });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getLessonsList = async (req, res) => {
    try {
        const lessons = await Lesson.findAll({ attributes: ['id', 'title', 'description'] });
        res.status(200).send(lessons);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getLessonDetails = async (req, res) => {
    try {
        const lesson = await Lesson.findByPk(req.params.lessonId);
        if (!lesson) return res.status(404).send({ message: "Lekcja nie została znaleziona." });
        res.status(200).send(lesson);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// --- 2. ZARZĄDZANIE PYTANIAMI ---
exports.getQuestions = async (req, res) => {
    const { lessonId, type } = req.params;
    try {
        const questions = await Question.findAll({
            where: { lessonId: lessonId, type: type },
            attributes: ['id', 'question_text', 'options', 'correct_answer', 'type']
        });
        res.status(200).send(questions);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.createQuestion = async (req, res) => {
    try {
        const question = await Question.create({
            question_text: req.body.question_text,
            type: req.body.type,
            options: req.body.options,
            correct_answer: req.body.correct_answer,
            lessonId: req.params.lessonId
        });
        res.status(201).send(question);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateQuestion = async (req, res) => {
    try {
        const id = req.params.questionId;
        const [updated] = await Question.update({
            question_text: req.body.question_text,
            options: req.body.options,
            correct_answer: req.body.correct_answer,
            type: req.body.type
        }, {
            where: { id: id }
        });

        if (updated) {
            const updatedQuestion = await Question.findByPk(id);
            return res.status(200).send(updatedQuestion);
        }
        res.status(404).send({ message: "Nie znaleziono pytania." });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteQuestion = async (req, res) => {
    try {
        const deleted = await Question.destroy({ where: { id: req.params.questionId } });
        if (deleted) return res.status(200).send({ message: "Pytanie usunięte." });
        res.status(404).send({ message: "Nie znaleziono pytania." });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

// --- 3. WYNIKI I RAPORTY ---
exports.checkAnswers = async (req, res) => {
    const { answers, lessonId, type } = req.body;
    try {
        const questionIds = Object.keys(answers);
        const questions = await Question.findAll({
            where: { id: { [Op.in]: questionIds } },
            attributes: ['id', 'correct_answer']
        });

        let correctCount = 0;
        let totalCount = questionIds.length;
        const detailedResults = {};

        questions.forEach(q => {
            const userAnswer = (answers[q.id] || "").trim().toLowerCase();
            const dbAnswer = (q.correct_answer || "").trim().toLowerCase();
            const isCorrect = (userAnswer === dbAnswer);

            detailedResults[q.id] = { isCorrect, correctAnswer: q.correct_answer };
            if (isCorrect) correctCount++;
        });

        const score = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

        if (req.userId && lessonId) {
            await Result.create({
                score: score,
                maxScore: 100,
                type: type.toUpperCase(),
                userId: req.userId,
                lessonId: lessonId
            });
        }

        res.status(200).send({
            score,
            correctCount,
            totalCount,
            detailedResults,
            message: `Twój wynik: ${score}%`
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getUserProgress = async (req, res) => {
    try {
        const results = await Result.findAll({
            where: { userId: req.userId },
            include: [{
                model: Lesson,
                as: 'lesson',
                attributes: ['title']
            }],
            order: [['createdAt', 'DESC']]
        });
        res.status(200).send(results);
    } catch (error) {
        res.status(500).send({ message: "Błąd podczas pobierania Twoich postępów." });
    }
};

exports.getAllProgressReports = async (req, res) => {
    try {
        const results = await Result.findAll({
            include: [
                {
                    model: Lesson,
                    as: 'lesson',
                    attributes: ['title']
                },
                {
                    model: User,
                    as: 'user',
                    attributes: ['username']
                }
            ],
            order: [['createdAt', 'DESC']]
        });
        res.status(200).send(results);
    } catch (error) {
        console.error("Błąd pobierania wszystkich raportów:", error);
        res.status(500).send({ message: "Nie udało się pobrać raportów postępów z bazy." });
    }
};
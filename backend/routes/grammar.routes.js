const { authJwt } = require("../middleware");
const controller = require("../controllers/grammar.controller");

module.exports = function (app) {
    app.use(function (req, res, next) {
        res.header(
            "Access-Control-Allow-Headers",
            "x-access-token, Origin, Content-Type, Accept"
        );
        next();
    });

    app.get("/api/content/lessons", [authJwt.verifyToken], controller.getLessonsList);

    app.get("/api/content/lessons/:lessonId", [authJwt.verifyToken], controller.getLessonDetails);

    app.get("/api/content/questions/:lessonId/:type", [authJwt.verifyToken], controller.getQuestions);

    app.post("/api/content/check", [authJwt.verifyToken], controller.checkAnswers);

    app.get("/api/content/progress", [authJwt.verifyToken], controller.getUserProgress);

    app.get(
        "/api/content/all-progress",
        [authJwt.verifyToken],
        controller.getAllProgressReports
    );

    app.post(
        "/api/content/lessons",
        [authJwt.verifyToken],
        controller.createLesson
    );

    app.put(
        "/api/content/lessons/:lessonId",
        [authJwt.verifyToken],
        controller.updateLesson
    );

    app.delete(
        "/api/content/lessons/:lessonId",
        [authJwt.verifyToken],
        controller.deleteLesson
    );

    app.post(
        "/api/content/lessons/:lessonId/questions",
        [authJwt.verifyToken],
        controller.createQuestion
    );

    app.put(
        "/api/content/questions/:questionId",
        [authJwt.verifyToken],
        controller.updateQuestion
    );

    app.delete(
        "/api/content/questions/:questionId",
        [authJwt.verifyToken],
        controller.deleteQuestion
    );
};
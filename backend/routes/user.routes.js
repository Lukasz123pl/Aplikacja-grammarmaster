const { authJwt } = require("../middleware");
const controller = require("../controllers/user.controller");

module.exports = function (app) {
    app.use(function (req, res, next) {
        res.header(
            "Access-Control-Allow-Headers",
            "x-access-token, Origin, Content-Type, Accept"
        );
        next();
    });

    app.get(
        "/api/test/admin/users",
        [authJwt.verifyToken, authJwt.isAdmin],
        controller.getAllUsers
    );

    app.put(
        "/api/test/admin/users/:id",
        [authJwt.verifyToken, authJwt.isAdmin],
        controller.updateUser
    );

    app.delete(
        "/api/test/admin/users/:id",
        [authJwt.verifyToken, authJwt.isAdmin],
        controller.deleteUser
    );

    app.get(
        "/api/test/progress",
        [authJwt.verifyToken],
        controller.getUserProgress
    );

    app.get(
        "/api/test/all-progress",
        [authJwt.verifyToken],
        controller.getAllProgressReports
    );
};
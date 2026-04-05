"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllUsersController = getAllUsersController;
exports.updateUserController = updateUserController;
exports.createUserController = createUserController;
exports.getUserController = getUserController;
exports.loginUserController = loginUserController;
const user_service_1 = require("./user.service");
const role_type_1 = require("../../types/role.type");
const status_type_1 = require("../../types/status.type");
const forbidden_error_1 = require("../../errors/forbidden.error");
const bad_request_error_1 = require("../../errors/bad-request.error");
async function getAllUsersController(req, res) {
    const { page, limit } = req.query;
    const pg = Number(page || 1);
    const lt = Number(limit || 10);
    const users = await (0, user_service_1.getAllUsersService)(pg, lt);
    res.status(200).json({
        users,
    });
}
async function updateUserController(req, res) {
    const { role, status } = req.body;
    const { userId } = req.params;
    if (req.user?.id === userId)
        throw new bad_request_error_1.BadRequestError("You can not change your own role or status");
    const user = await (0, user_service_1.updateUserService)(userId, { role, status });
    return res.status(200).json({ user });
}
async function createUserController(req, res) {
    const { name, email, password, role, status } = req.body;
    const data = { name, email, password, role: role_type_1.Role.VIEWER, status: status_type_1.Status.ACTIVE };
    if (role === role_type_1.Role.ADMIN)
        throw new bad_request_error_1.BadRequestError("You can not create a User with role as admin");
    if (role !== undefined)
        data.role = role;
    if (status !== undefined)
        data.status = status;
    const user = await (0, user_service_1.createUserService)(data);
    return res.status(201).json({ user });
}
async function getUserController(req, res) {
    const { userId } = req.params;
    if (req.user && req.user.role !== role_type_1.Role.ADMIN && req.user.id != userId)
        throw new forbidden_error_1.ForbiddenError();
    const user = await (0, user_service_1.getUserService)(userId);
    return res.status(200).json({ user });
}
async function loginUserController(req, res) {
    const { email, password } = req.body;
    const user = await (0, user_service_1.authenticateUserService)(email, password);
    const token = user.generateJWT();
    return res.status(200).send({ user,
        token
    });
}
//# sourceMappingURL=user.controller.js.map
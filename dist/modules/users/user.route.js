"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRoutes = void 0;
const express_1 = require("express");
const user_controller_1 = require("./user.controller");
const express_validator_1 = require("express-validator");
const request_validaton_middleware_1 = require("../../middlewares/request-validaton.middleware");
const role_type_1 = require("../../types/role.type");
const status_type_1 = require("../../types/status.type");
const auth_middleware_1 = require("../../middlewares/auth.middleware");
const require_role_midddleware_1 = require("../../middlewares/require-role.midddleware");
const router = (0, express_1.Router)();
exports.UserRoutes = router;
// Creating user
router.post("/", [
    (0, express_validator_1.body)("name")
        .notEmpty()
        .withMessage("Name is required")
        .isLength({ min: 3, max: 200 })
        .withMessage("Name must be between 3 and 200 characters"),
    (0, express_validator_1.body)("email")
        .notEmpty()
        .withMessage("Email is required")
        .trim()
        .isEmail()
        .withMessage("Email should be valid")
        .toLowerCase(),
    (0, express_validator_1.body)("password")
        .notEmpty()
        .withMessage("Password is required")
        .isLength({ min: 6 })
        .withMessage("Password must have atleast 6 char long"),
    (0, express_validator_1.body)("role")
        .optional()
        .isIn(Object.values(role_type_1.Role))
        .withMessage("Role must be admin, analyst, or viewer"),
    (0, express_validator_1.body)("status")
        .optional()
        .isIn(Object.values(status_type_1.Status))
        .withMessage("Status must be active, or inactive"),
], request_validaton_middleware_1.requestValidationMiddleware, auth_middleware_1.authMiddleware, (0, require_role_midddleware_1.requireRoleMiddleware)(role_type_1.Role.ADMIN), user_controller_1.createUserController);
// login user
router.post("/login", [
    (0, express_validator_1.body)("email")
        .notEmpty()
        .withMessage("Email is required")
        .trim()
        .isEmail()
        .withMessage("Email should be valid")
        .toLowerCase(),
    (0, express_validator_1.body)("password").notEmpty().withMessage("Password is required"),
], request_validaton_middleware_1.requestValidationMiddleware, user_controller_1.loginUserController);
// get all users
router.get("/", auth_middleware_1.authMiddleware, (0, require_role_midddleware_1.requireRoleMiddleware)(role_type_1.Role.ADMIN), [
    (0, express_validator_1.query)("page")
        .optional()
        .isInt({ min: 1 })
        .withMessage("Page should a positive integer "),
    (0, express_validator_1.query)("limit")
        .optional()
        .isInt({ min: 1 })
        .withMessage("Limit should a positive integer "),
], request_validaton_middleware_1.requestValidationMiddleware, user_controller_1.getAllUsersController);
// Assigning roles to user and Managing user status such as active or inactive
router.patch("/:userId", auth_middleware_1.authMiddleware, (0, require_role_midddleware_1.requireRoleMiddleware)(role_type_1.Role.ADMIN), [
    (0, express_validator_1.param)("userId")
        .notEmpty()
        .withMessage("UserId is required")
        .isMongoId()
        .withMessage("Invalid MongoDB ID"),
    (0, express_validator_1.body)("role")
        .optional()
        .isIn(Object.values(role_type_1.Role))
        .withMessage("Role must be admin, analyst, or viewer"),
    (0, express_validator_1.body)("status")
        .optional()
        .isIn(Object.values(status_type_1.Status))
        .withMessage("Status must be active, or inactive"),
], request_validaton_middleware_1.requestValidationMiddleware, user_controller_1.updateUserController);
// get single user
router.get("/:userId", auth_middleware_1.authMiddleware, (0, require_role_midddleware_1.requireRoleMiddleware)(role_type_1.Role.ADMIN, role_type_1.Role.ANALYST, role_type_1.Role.VIEWER), [
    (0, express_validator_1.param)("userId")
        .notEmpty()
        .withMessage("userId is required")
        .isMongoId()
        .withMessage("Invalid MongoDB ID"),
], request_validaton_middleware_1.requestValidationMiddleware, user_controller_1.getUserController);
//# sourceMappingURL=user.route.js.map
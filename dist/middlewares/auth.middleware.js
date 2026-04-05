"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
const unautorized_error_1 = require("../errors/unautorized.error");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const jwt_config_1 = require("../configs/jwt.config");
const status_type_1 = require("../types/status.type");
function authMiddleware(req, res, next) {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
        throw new unautorized_error_1.UnauthorizedError("Token not provided");
    }
    const token = header.split(" ")[1];
    try {
        const payload = jsonwebtoken_1.default.verify(token, jwt_config_1.jwtConfig.JWT_SECRET);
        req.user = payload;
        if (req.user?.status === status_type_1.Status.INACTIVE)
            throw new unautorized_error_1.UnauthorizedError("Your status is inactive please contact your admin");
        next();
    }
    catch (error) {
        if (error instanceof jsonwebtoken_1.default.TokenExpiredError) {
            throw new unautorized_error_1.UnauthorizedError("Token expired");
        }
        throw new unautorized_error_1.UnauthorizedError("Invalid token");
    }
}
//# sourceMappingURL=auth.middleware.js.map
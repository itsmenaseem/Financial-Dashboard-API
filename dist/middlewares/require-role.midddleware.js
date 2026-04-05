"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireRoleMiddleware = void 0;
const forbidden_error_1 = require("../errors/forbidden.error");
const requireRoleMiddleware = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            throw new forbidden_error_1.ForbiddenError();
        }
        return next();
    };
};
exports.requireRoleMiddleware = requireRoleMiddleware;
//# sourceMappingURL=require-role.midddleware.js.map
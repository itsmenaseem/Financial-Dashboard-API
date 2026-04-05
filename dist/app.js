"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const user_route_1 = require("./modules/users/user.route");
const error_middleware_1 = require("./middlewares/error.middleware");
const not_found_error_1 = require("./errors/not-found.error");
const record_route_1 = require("./modules/records/record.route");
const dashboard_route_1 = require("./modules/dashboard/dashboard.route");
const auth_middleware_1 = require("./middlewares/auth.middleware");
const app = (0, express_1.default)();
exports.app = app;
app.use(express_1.default.urlencoded({ extended: true }));
app.use(express_1.default.json());
app.use("/users", user_route_1.UserRoutes);
app.use("/records", auth_middleware_1.authMiddleware, record_route_1.RecordRoutes);
app.use("/dashboards", auth_middleware_1.authMiddleware, dashboard_route_1.DashboardRoutes);
app.use((req, res, next) => {
    throw new not_found_error_1.NotFoundError();
});
app.use(error_middleware_1.errorMiddleware);
//# sourceMappingURL=app.js.map
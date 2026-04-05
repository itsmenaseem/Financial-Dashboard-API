"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardRoutes = void 0;
const express_1 = require("express");
const dashboard_controller_1 = require("./dashboard.controller");
const auth_middleware_1 = require("../../middlewares/auth.middleware");
const router = (0, express_1.Router)();
exports.DashboardRoutes = router;
router.use(auth_middleware_1.authMiddleware);
//  summary
router.get("/summary", dashboard_controller_1.getSummaryController);
//  summary category wise
router.get("/category", dashboard_controller_1.getCategoryController);
// recent activity
router.get("/recent", dashboard_controller_1.getRecentController);
// monthly trend
router.get("/trend", dashboard_controller_1.getTrendController);
//# sourceMappingURL=dashboard.route.js.map
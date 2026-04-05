"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSummaryController = getSummaryController;
exports.getCategoryController = getCategoryController;
exports.getRecentController = getRecentController;
exports.getTrendController = getTrendController;
const dashboard_service_1 = require("./dashboard.service");
async function getSummaryController(req, res) {
    const userId = req.user.id;
    const data = await (0, dashboard_service_1.getSummaryService)();
    return res.status(200).json(data);
}
async function getCategoryController(req, res) {
    const userId = req.user.id;
    const data = await (0, dashboard_service_1.getCategoryService)();
    return res.status(200).json(data);
}
async function getRecentController(req, res) {
    const userId = req.user.id;
    const data = await (0, dashboard_service_1.getRecentService)();
    return res.status(200).json(data);
}
async function getTrendController(req, res) {
    const userId = req.user.id;
    const data = await (0, dashboard_service_1.getTrendService)();
    return res.status(200).json(data);
}
//# sourceMappingURL=dashboard.controller.js.map
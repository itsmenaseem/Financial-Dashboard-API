"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSummaryService = getSummaryService;
exports.getCategoryService = getCategoryService;
exports.getRecentService = getRecentService;
exports.getTrendService = getTrendService;
const dashboard_repository_1 = require("./dashboard.repository");
function getSummaryService() {
    return (0, dashboard_repository_1.getSummary)();
}
function getCategoryService() {
    return (0, dashboard_repository_1.getCategoryData)();
}
function getRecentService() {
    return (0, dashboard_repository_1.getRecentRecords)();
}
function getTrendService() {
    return (0, dashboard_repository_1.getMonthlyTrend)();
}
//# sourceMappingURL=dashboard.service.js.map
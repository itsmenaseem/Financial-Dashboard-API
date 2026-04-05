import { getSummary, getCategoryData, getRecentRecords, getMonthlyTrend } from "./dashboard.repository";

export function getSummaryService() {
    return getSummary();
}

export function getCategoryService() {
    return getCategoryData();
}

export function getRecentService() {
    return getRecentRecords();
}

export function getTrendService() {
    return getMonthlyTrend();
}
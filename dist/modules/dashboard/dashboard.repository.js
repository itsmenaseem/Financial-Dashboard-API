"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSummary = getSummary;
exports.getCategoryData = getCategoryData;
exports.getRecentRecords = getRecentRecords;
exports.getMonthlyTrend = getMonthlyTrend;
const record_model_1 = require("../records/record.model");
async function getSummary() {
    const result = await record_model_1.Record.aggregate([
        { $match: {} },
        {
            $group: {
                _id: "$type",
                total: { $sum: "$amount" }
            }
        }
    ]);
    let income = 0, expense = 0;
    result.forEach(r => {
        if (r._id === "income")
            income = r.total;
        if (r._id === "expense")
            expense = r.total;
    });
    return {
        income,
        expense,
        balance: income - expense
    };
}
async function getCategoryData() {
    return record_model_1.Record.aggregate([
        { $match: {} },
        {
            $group: {
                _id: "$category",
                total: { $sum: "$amount" }
            }
        },
        {
            $project: {
                category: "$_id",
                total: 1,
                _id: 0
            }
        }
    ]);
}
async function getRecentRecords() {
    return record_model_1.Record.find({})
        .sort({ createdAt: -1 })
        .limit(5)
        .lean();
}
async function getMonthlyTrend() {
    return record_model_1.Record.aggregate([
        { $match: {} },
        {
            $group: {
                _id: {
                    month: { $month: "$date" },
                    type: "$type"
                },
                total: { $sum: "$amount" }
            }
        },
        {
            $group: {
                _id: "$_id.month",
                income: {
                    $sum: {
                        $cond: [{ $eq: ["$_id.type", "income"] }, "$total", 0]
                    }
                },
                expense: {
                    $sum: {
                        $cond: [{ $eq: ["$_id.type", "expense"] }, "$total", 0]
                    }
                }
            }
        },
        {
            $project: {
                month: "$_id",
                income: 1,
                expense: 1,
                _id: 0
            }
        },
        { $sort: { month: 1 } }
    ]);
}
//# sourceMappingURL=dashboard.repository.js.map
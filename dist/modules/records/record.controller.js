"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRecordController = createRecordController;
exports.searchRecordsController = searchRecordsController;
exports.deleteRecordController = deleteRecordController;
exports.updateRecordController = updateRecordController;
exports.getRecordController = getRecordController;
exports.getRecordsController = getRecordsController;
const record_service_1 = require("./record.service");
const bad_request_error_1 = require("../../errors/bad-request.error");
const date_util_1 = require("../../utils/date.util");
async function createRecordController(req, res) {
    const { amount, type, category, date, description } = req.body;
    const parsedDate = (0, date_util_1.parseDDMMYYYY)(date);
    const data = { amount, type, category, date: parsedDate, description };
    const id = req.user?.id;
    const record = await (0, record_service_1.createRecordService)(id, data);
    return res.status(201).json({ record });
}
async function searchRecordsController(req, res) {
    const { date, type, category, page, limit } = req.query;
    if (date === undefined && type === undefined && category === undefined)
        throw new bad_request_error_1.BadRequestError("Please provide filter to search upon");
    const pg = Number(page) || 1;
    const lt = Number(limit) || 10;
    const filter = {};
    if (date !== undefined)
        filter.date = (0, date_util_1.parseDDMMYYYY)(date);
    if (category !== undefined)
        filter.category = category;
    if (type !== undefined)
        filter.type = type;
    const records = await (0, record_service_1.searchRecordsService)(filter, pg, lt);
    return res.status(200).json({ records });
}
async function deleteRecordController(req, res) {
    const { recordId } = req.params;
    const deleted = await (0, record_service_1.deleteRecordService)(recordId);
    res.status(200).json({ record: deleted });
}
async function updateRecordController(req, res) {
    const { amount, type, category, date, description } = req.body;
    const { recordId } = req.params;
    const data = {};
    if (amount === undefined && type === undefined && category === undefined && date === undefined && description === undefined)
        throw new bad_request_error_1.BadRequestError("Nothing to update");
    if (amount !== undefined)
        data.amount = amount;
    if (type !== undefined)
        data.type = type;
    if (category !== undefined)
        data.category = category;
    if (date !== undefined)
        data.date = (0, date_util_1.parseDDMMYYYY)(date);
    if (description !== undefined)
        data.description = description;
    const updatedRecord = await (0, record_service_1.updateRecordService)(recordId, data);
    return res.status(200).json({ updatedRecord });
}
async function getRecordController(req, res) {
    const { recordId } = req.params;
    const record = await (0, record_service_1.getRecordService)(recordId);
    return res.status(200).json({ record });
}
async function getRecordsController(req, res) {
    const { page, limit } = req.query;
    const pg = Number(page) || 1;
    const lt = Number(limit) || 10;
    const records = await (0, record_service_1.getRecordsService)(pg, lt);
    return res.status(200).json({ records });
}
//# sourceMappingURL=record.controller.js.map
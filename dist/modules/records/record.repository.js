"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRecordById = createRecordById;
exports.searchRecords = searchRecords;
exports.deleteRecordById = deleteRecordById;
exports.updateRecordById = updateRecordById;
exports.getRecords = getRecords;
exports.getRecordById = getRecordById;
const record_model_1 = require("./record.model");
function createRecordById(id, data) {
    return record_model_1.Record.create({
        userId: id,
        ...data
    });
}
function searchRecords(data, page, limit) {
    return record_model_1.Record.find({
        ...data
    }).sort({ createdAt: -1 }).limit(limit).skip(limit * (page - 1)).lean();
}
function deleteRecordById(id) {
    return record_model_1.Record.findByIdAndDelete(id).lean();
}
function updateRecordById(id, data) {
    return record_model_1.Record.findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean();
}
function getRecords(page, limit) {
    return record_model_1.Record.find().sort({ createdAt: -1 }).limit(limit).skip(limit * (page - 1)).lean();
}
function getRecordById(id) {
    return record_model_1.Record.findById(id).lean();
}
//# sourceMappingURL=record.repository.js.map
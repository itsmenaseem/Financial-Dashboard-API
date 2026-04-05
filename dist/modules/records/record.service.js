"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRecordService = createRecordService;
exports.searchRecordsService = searchRecordsService;
exports.deleteRecordService = deleteRecordService;
exports.updateRecordService = updateRecordService;
exports.getRecordsService = getRecordsService;
exports.getRecordService = getRecordService;
const not_found_error_1 = require("../../errors/not-found.error");
const record_repository_1 = require("./record.repository");
/**
 * Create record
 * @param id - User's Id
 * @param data - It is data required to created record
 * @returns RecordDoc on successful creation on record
 */
async function createRecordService(id, data) {
    const record = await (0, record_repository_1.createRecordById)(id, data);
    return record;
}
/**
 * Retrieves a paginated list of records for search query.
 * @param filter - filter on which want search result (type,date,category)
 * @param page - Page number (starting from 1)
 * @param limit - Number of users to return per page
 *
 * @returns Array of record documents for the requested page
 */
async function searchRecordsService(filter, page, limit) {
    const records = await (0, record_repository_1.searchRecords)(filter, page, limit);
    return records;
}
/**
 *
 * @param id - Record's unique id
 * @throw NotFoundError if record id does not exist
 * @returns delete record document
 */
async function deleteRecordService(id) {
    const record = await (0, record_repository_1.deleteRecordById)(id);
    if (!record)
        throw new not_found_error_1.NotFoundError("Record does not found");
    return record;
}
/**
 *
 * @param id - Record's unique id
 * @param data - data which needs to be updated
 * @throw  NotFoundError if record id does not exist
 * @returns updated record document
 */
async function updateRecordService(id, data) {
    const record = await (0, record_repository_1.updateRecordById)(id, data);
    if (!record)
        throw new not_found_error_1.NotFoundError("Record does not found");
    return record;
}
/**
 * Retrieves a paginated list of records.
 * @param filter - filter on which want search result (type,date,category)
 * @param page - Page number (starting from 1)
 * @param limit - Number of users to return per page
 *
 * @returns Array of record documents for the requested page
 */
async function getRecordsService(page, limit) {
    return (0, record_repository_1.getRecords)(page, limit);
}
/**
 *
 * @param id - Record's unique id
 * @throw  NotFoundError if record id does not exist
 * @returns record document
 */
async function getRecordService(id) {
    const record = await (0, record_repository_1.getRecordById)(id);
    if (!record)
        throw new not_found_error_1.NotFoundError("Record does not exist");
    return record;
}
//# sourceMappingURL=record.service.js.map
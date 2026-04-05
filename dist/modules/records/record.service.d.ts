import { CreateRecordInput } from "../../types/create-record-input.type";
import { SearchFilter } from "../../types/search-filter.type";
import { updateRecordInput } from "../../types/update-record-input.type";
import { RecordDoc } from "./record.model";
/**
 * Create record
 * @param id - User's Id
 * @param data - It is data required to created record
 * @returns RecordDoc on successful creation on record
 */
export declare function createRecordService(id: string, data: CreateRecordInput): Promise<RecordDoc>;
/**
 * Retrieves a paginated list of records for search query.
 * @param filter - filter on which want search result (type,date,category)
 * @param page - Page number (starting from 1)
 * @param limit - Number of users to return per page
 *
 * @returns Array of record documents for the requested page
 */
export declare function searchRecordsService(filter: SearchFilter, page: number, limit: number): Promise<RecordDoc[]>;
/**
 *
 * @param id - Record's unique id
 * @throw NotFoundError if record id does not exist
 * @returns delete record document
 */
export declare function deleteRecordService(id: string): Promise<RecordDoc>;
/**
 *
 * @param id - Record's unique id
 * @param data - data which needs to be updated
 * @throw  NotFoundError if record id does not exist
 * @returns updated record document
 */
export declare function updateRecordService(id: string, data: updateRecordInput): Promise<RecordDoc>;
/**
 * Retrieves a paginated list of records.
 * @param filter - filter on which want search result (type,date,category)
 * @param page - Page number (starting from 1)
 * @param limit - Number of users to return per page
 *
 * @returns Array of record documents for the requested page
 */
export declare function getRecordsService(page: number, limit: number): Promise<RecordDoc[]>;
/**
 *
 * @param id - Record's unique id
 * @throw  NotFoundError if record id does not exist
 * @returns record document
 */
export declare function getRecordService(id: string): Promise<RecordDoc>;
//# sourceMappingURL=record.service.d.ts.map
import { NotFoundError } from "../../errors/not-found.error";
import { CreateRecordInput } from "../../types/create-record-input.type";
import { SearchFilter } from "../../types/search-filter.type";
import { updateRecordInput } from "../../types/update-record-input.type";
import { RecordDoc } from "./record.model";
import { createRecordById, deleteRecordById, getRecordById, getRecords, searchRecords, updateRecordById } from "./record.repository";

/**
 * Create record 
 * @param id - User's Id 
 * @param data - It is data required to created record
 * @returns RecordDoc on successful creation on record
 */

export async function createRecordService(id:string,data:CreateRecordInput):Promise<RecordDoc>{
    const record = await createRecordById(id,data);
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

export async function searchRecordsService(filter:SearchFilter,page:number,limit:number):Promise<RecordDoc []>{
    const records = await searchRecords(filter,page,limit);
    return records;
}

/**
 * 
 * @param id - Record's unique id
 * @throw NotFoundError if record id does not exist
 * @returns delete record document  
 */

export async function deleteRecordService(id:string):Promise<RecordDoc>{
    const record = await deleteRecordById(id);
    if(!record)throw new NotFoundError("Record does not found");
    return record;
}

/**
 * 
 * @param id - Record's unique id
 * @param data - data which needs to be updated
 * @throw  NotFoundError if record id does not exist
 * @returns updated record document
 */

export async function updateRecordService(id:string , data:updateRecordInput):Promise<RecordDoc>{
    const record = await updateRecordById(id,data);
    if(!record)throw new NotFoundError("Record does not found");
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

export async function getRecordsService(page:number,limit:number):Promise<RecordDoc []>{
    return  getRecords(page,limit);
}
/**
 * 
 * @param id - Record's unique id
 * @throw  NotFoundError if record id does not exist
 * @returns record document 
 */
export async function getRecordService(id:string):Promise<RecordDoc>{
    const record = await getRecordById(id);
    if(!record)throw new NotFoundError("Record does not exist");
    return record;
}
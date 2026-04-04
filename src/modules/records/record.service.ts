import { CreateRecordInput } from "../../types/create-record-input.type";
import { SearchFilter } from "../../types/search-filter.type";
import { RecordDoc } from "./record.model";
import { createRecordById, searchRecords } from "./record.repositotry";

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



export async function searchRecordsService(filter:SearchFilter,page:number,limit:number):Promise<RecordDoc []>{
    const records = await searchRecords(filter,page,limit);
    return records;
}
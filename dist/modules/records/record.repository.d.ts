import { CreateRecordInput } from "../../types/create-record-input.type";
import { SearchFilter } from "../../types/search-filter.type";
import { updateRecordInput } from "../../types/update-record-input.type";
import { RecordDoc } from "./record.model";
export declare function createRecordById(id: string, data: CreateRecordInput): Promise<RecordDoc>;
export declare function searchRecords(data: SearchFilter, page: number, limit: number): Promise<RecordDoc[]>;
export declare function deleteRecordById(id: string): Promise<RecordDoc | null>;
export declare function updateRecordById(id: string, data: updateRecordInput): Promise<RecordDoc | null>;
export declare function getRecords(page: number, limit: number): Promise<RecordDoc[]>;
export declare function getRecordById(id: string): Promise<RecordDoc | null>;
//# sourceMappingURL=record.repository.d.ts.map
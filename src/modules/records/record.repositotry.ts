import { CreateRecordInput } from "../../types/create-record-input.type";
import { SearchFilter } from "../../types/search-filter.type";
import { Record } from "./record.model";


export function createRecordById(id:string,data:CreateRecordInput){
    return Record.create({
        userId:id,
        ...data
    });
}
export function searchRecords(data:SearchFilter,page:number , limit:number){
    return Record.find({
        ...data
    }).sort({createdAt:-1}).limit(limit).skip(limit*(page-1))
}
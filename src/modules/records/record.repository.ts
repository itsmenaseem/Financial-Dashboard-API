import { CreateRecordInput } from "../../types/create-record-input.type";
import { SearchFilter } from "../../types/search-filter.type";
import { updateRecordInput } from "../../types/update-record-input.type";
import { Record, RecordDoc } from "./record.model";


export function createRecordById(id:string,data:CreateRecordInput):Promise<RecordDoc>{
    return Record.create({
        userId:id,
        ...data
    });
}

export function searchRecords(data:SearchFilter,page:number , limit:number):Promise<RecordDoc []>{
    return Record.find({
        ...data
    }).sort({createdAt:-1}).limit(limit).skip(limit*(page-1)).lean()
}

export function deleteRecordById(id:string):Promise<RecordDoc | null>{
    return Record.findByIdAndDelete(id).lean();
}

export function updateRecordById(id:string,data:updateRecordInput):Promise<RecordDoc | null>{
    return Record.findByIdAndUpdate(id,
        data,
        {new:true,runValidators:true}
    ).lean()
}

export function getRecords(page:number,limit:number):Promise<RecordDoc []>{
    return Record.find().sort({createdAt:-1}).limit(limit).skip(limit*(page-1)).lean();
}

export function getRecordById(id:string):Promise<RecordDoc|null >{
    return Record.findById(id).lean();
}
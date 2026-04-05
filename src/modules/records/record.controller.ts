import { Request, Response } from "express";
import { createRecordService, deleteRecordService, getRecordService, getRecordsService, searchRecordsService, updateRecordService } from "./record.service";
import { CreateRecordInput } from "../../types/create-record-input.type";
import { BadRequestError } from "../../errors/bad-request.error";
import { SearchFilter } from "../../types/search-filter.type";
import { Expense } from "../../types/expense-category.type";
import { Income } from "../../types/income-category.type";
import { Transaction } from "../../types/transaction.type";
import { updateRecordInput } from "../../types/update-record-input.type";
import { parseDDMMYYYY } from "../../utils/date.util";

export async function createRecordController(req:Request,res:Response){
    const {amount,type,category,date,description} = req.body
    const parsedDate = parseDDMMYYYY(date as string);
    const data :CreateRecordInput = {amount,type,category,date:parsedDate,description}
    const id = req.user?.id;
    const record = await createRecordService(id!,data);
    return res.status(201).json({record});
}


export async function searchRecordsController(req:Request,res:Response){
    const {date,type,category,page , limit} = req.query
    if(date === undefined && type === undefined && category === undefined)throw new BadRequestError("Please provide filter to search upon");
    const pg = Number(page) || 1;
    const lt = Number(limit) || 10;
    const filter:SearchFilter = {}
    if(date !== undefined)filter.date = parseDDMMYYYY(date as string);
    if(category !== undefined)filter.category = category as (Expense | Income);
    if(type !== undefined)filter.type = type as Transaction;
    const records = await searchRecordsService(filter,pg,lt);
    return res.status(200).json({records});
}


export async function deleteRecordController(req:Request,res:Response){
    const {recordId} = req.params
    const deleted = await deleteRecordService(recordId as string);
    res.status(200).json({record:deleted})
}


export async function updateRecordController(req:Request,res:Response){
    const {amount,type,category,date,description} = req.body;
    const {recordId} = req.params;
    const data:updateRecordInput = {};
    if(amount === undefined && type === undefined && category === undefined && date === undefined && description === undefined)throw new BadRequestError("Nothing to update")
    if(amount !== undefined)data.amount = amount
    if(type !== undefined)data.type = type as Transaction
    if(category !== undefined)data.category = category as (Expense | Income)
    if(date !== undefined)data.date = parseDDMMYYYY(date as string)
    if(description !== undefined)data.description = description
    const updatedRecord = await updateRecordService(recordId as string, data);
    return res.status(200).json({updatedRecord})
}


export async function getRecordController(req:Request,res:Response){
    const {recordId} = req.params;
    const record = await getRecordService(recordId as string );
    return res.status(200).json({record})
}


export async function getRecordsController(req:Request,res:Response){
    const {page,limit} = req.query;
    const pg = Number(page) || 1;
    const lt = Number(limit) || 10;
    const records = await getRecordsService(pg,lt);
    return res.status(200).json({records});
}
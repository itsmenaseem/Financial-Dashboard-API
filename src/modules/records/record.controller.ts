import { Request, Response } from "express";
import { createRecordService, searchRecordsService } from "./record.service";
import { CreateRecordInput } from "../../types/create-record-input.type";
import { BadRequestError } from "../../errors/bad-request.error";
import { SearchFilter } from "../../types/search-filter.type";
import { captureRejectionSymbol } from "events";
import { Expense } from "../../types/expense-category.type";
import { Income } from "../../types/income-category.type";
import { Transaction } from "../../types/transaction.type";

export async function createRecordController(req:Request,res:Response){
    const {amount,type,category,date,description} = req.body
    const data :CreateRecordInput = {amount,type,category,date,description}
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
    if(date !== undefined)filter.date = new Date(date as string);
    if(category !== undefined)filter.category = category as (Expense | Income);
    if(type !== undefined)filter.type = type as Transaction;
    const records = await searchRecordsService(filter,pg,lt);
    return res.status(200).json({records});
}


export async function deleteRecordController(req:Request,res:Response){

}


export async function updateRecordController(req:Request,res:Response){

}


export async function getRecordController(req:Request,res:Response){

}


export async function getAllRecordController(req:Request,res:Response){

}
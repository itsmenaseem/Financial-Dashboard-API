import mongoose, { Document, Schema } from "mongoose";
import { Expense } from "../../types/expense-category.type";
import { Income } from "../../types/income-category.type";
import { Transaction } from "../../types/transaction.type";

const incomeValues = Object.values(Income) as string[];
const expenseValues = Object.values(Expense) as string[] ;
const transactionValues = Object.values(Transaction) as string[];
export interface RecordDoc extends Document {
    userId:string;
    amount:number;
    type:Transaction
    category: Income | Expense
    date:Date
    description:string
}

const recordSchema = new Schema<RecordDoc>({
    userId:{
        type:String,
        required:true,
    },
    amount:{
        type:Number,
        required:true,
        min:0
    },
    type:{
        type:String,
        required:true,
        enum:transactionValues
    },
    category:{
        type:String,
        required:true,
        enum:[...expenseValues,...incomeValues],
    },
    date:{
            type:Date,
            required:true,
        }
        ,
    description:{
         type:String,
        required:true,
        trim:true,
        minLength:3
    }
},{
    timestamps:true,
    toJSON:{
        transform(doc,ret:any){
            ret.id = ret._id
            delete ret._id
            delete ret.userId
            delete ret.__v
        }
    }
})



recordSchema.pre("save", function(this:RecordDoc) {
    const isIncome = this.type === Transaction.INCOME;
    const isExpense = this.type === Transaction.EXPENSE;

    if (isIncome && !incomeValues.includes(this.category as Income )) {
        throw new Error("Invalid category for income transaction");
    }
    if (isExpense && !expenseValues.includes(this.category as Expense)) {
        throw new Error("Invalid category for expense transaction");
    }
});

export const Record = mongoose.model<RecordDoc>("record",recordSchema);
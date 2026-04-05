import mongoose, { Document } from "mongoose";
import { Expense } from "../../types/expense-category.type";
import { Income } from "../../types/income-category.type";
import { Transaction } from "../../types/transaction.type";
export interface RecordDoc extends Document {
    userId: string;
    amount: number;
    type: Transaction;
    category: Income | Expense;
    date: Date;
    description: string;
}
export declare const Record: mongoose.Model<RecordDoc, {}, {}, {}, mongoose.Document<unknown, {}, RecordDoc, {}, mongoose.DefaultSchemaOptions> & RecordDoc & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, RecordDoc>;
//# sourceMappingURL=record.model.d.ts.map
import { Expense } from "./expense-category.type";
import { Income } from "./income-category.type";
import { Transaction } from "./transaction.type";
export interface updateRecordInput {
    amount?: number;
    type?: Transaction;
    category?: Expense | Income;
    date?: Date;
    description?: string;
}
//# sourceMappingURL=update-record-input.type.d.ts.map
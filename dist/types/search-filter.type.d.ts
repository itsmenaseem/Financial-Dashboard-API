import { Expense } from "./expense-category.type";
import { Income } from "./income-category.type";
import { Transaction } from "./transaction.type";
export interface SearchFilter {
    date?: Date;
    type?: Transaction;
    category?: Expense | Income;
}
//# sourceMappingURL=search-filter.type.d.ts.map
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Record = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const expense_category_type_1 = require("../../types/expense-category.type");
const income_category_type_1 = require("../../types/income-category.type");
const transaction_type_1 = require("../../types/transaction.type");
const incomeValues = Object.values(income_category_type_1.Income);
const expenseValues = Object.values(expense_category_type_1.Expense);
const transactionValues = Object.values(transaction_type_1.Transaction);
const recordSchema = new mongoose_1.Schema({
    userId: {
        type: String,
        required: true,
    },
    amount: {
        type: Number,
        required: true,
        min: 0
    },
    type: {
        type: String,
        required: true,
        enum: transactionValues
    },
    category: {
        type: String,
        required: true,
        enum: [...expenseValues, ...incomeValues],
    },
    date: {
        type: Date,
        required: true,
    },
    description: {
        type: String,
        required: true,
        trim: true,
        minLength: 3
    }
}, {
    timestamps: true,
    toJSON: {
        transform(doc, ret) {
            ret.id = ret._id;
            delete ret._id;
            delete ret.userId;
            delete ret.__v;
        }
    }
});
recordSchema.pre("save", function () {
    const isIncome = this.type === transaction_type_1.Transaction.INCOME;
    const isExpense = this.type === transaction_type_1.Transaction.EXPENSE;
    if (isIncome && !incomeValues.includes(this.category)) {
        throw new Error("Invalid category for income transaction");
    }
    if (isExpense && !expenseValues.includes(this.category)) {
        throw new Error("Invalid category for expense transaction");
    }
});
exports.Record = mongoose_1.default.model("record", recordSchema);
//# sourceMappingURL=record.model.js.map
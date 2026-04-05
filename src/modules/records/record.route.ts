
import { Router } from "express";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { requireRoleMiddleware } from "../../middlewares/require-role.midddleware";
import { Role } from "../../types/role.type";
import { requestValidationMiddleware } from "../../middlewares/request-validaton.middleware";
import { body, param, query } from "express-validator";
import { Transaction } from "../../types/transaction.type";
import { Expense } from "../../types/expense-category.type";
import { Income } from "../../types/income-category.type";
import { createRecordController, deleteRecordController, getRecordsController, getRecordController, searchRecordsController, updateRecordController } from "./record.controller";

const router = Router();
const transactionValue = Object.values(Transaction);
const expenseCat = Object.values(Expense);
const incomeCat = Object.values(Income);
// create record
router.post("/",requireRoleMiddleware(Role.ADMIN),[
    body("amount")
        .notEmpty().withMessage("Amount is required")
        .bail()
        .isFloat({gt:0}).withMessage("Amount must be a positive number"),
    body("type")
        .notEmpty().withMessage("Type is required")
        .bail()
        .isIn(transactionValue).withMessage(`Type only can be value present in this array: [ ${transactionValue} ]`),
    body("category")
        .notEmpty().withMessage("Category is required")
        .bail()
        .isIn([...expenseCat,...incomeCat]).withMessage(`Category only can be value present in this array: [ ${[...expenseCat,...incomeCat]} ]`),
    body("date")
        .notEmpty().withMessage("Date is required")
        .bail()
        .isDate({format:"DD-MM-YYYY"}).withMessage("Date should be valid"),
    body("description")
        .notEmpty().withMessage("Description is required")
        .bail()
        .isLength({min:3}).withMessage("Description must have alteast 3 characters"),
], requestValidationMiddleware,createRecordController)

// filter records search by category or date or type
router.get("/search",[
    query("type")
        .optional()
        .isIn(transactionValue).withMessage(`Type only can be value present in this array: [ ${transactionValue} ]`),
    query("category")
        .optional()
        .isIn([...expenseCat,...incomeCat]).withMessage(`Category only can be value present in this array: [ ${[...expenseCat,...incomeCat]} ]`),
    query("date")
        .optional()
        .isDate({format:"DD-MM-YYYY"}).withMessage("Date should be valid"),
    query("page")
        .optional()
        .isInt({min:1}).withMessage("Page must be a positive number"),
    query("limit")
        .optional()
        .isInt({min:1}).withMessage("Limit must be a positive number")
],requestValidationMiddleware,searchRecordsController)

// update record
router.patch("/:recordId",requireRoleMiddleware(Role.ADMIN),[
    param("recordId")
        .notEmpty().withMessage("Record Id is required")
        .isMongoId().withMessage("Invalid record Id "),
    body("amount")
        .optional()
        .notEmpty().withMessage("Amount is required")
        .bail()
        .isFloat({gt:0}).withMessage("Amount must be a positive number"),
    body("type")
        .optional()
        .notEmpty().withMessage("Type is required")
        .bail()
        .isIn(transactionValue).withMessage(`Type only can be value present in this array: [ ${transactionValue} ]`),
    body("category")
        .optional()
        .notEmpty().withMessage("Category is required")
        .bail()
        .isIn([...expenseCat,...incomeCat]).withMessage(`Category only can be value present in this array: [ ${[...expenseCat,...incomeCat]} ]`),
    body("date")
        .optional()
        .notEmpty().withMessage("Date is required")
        .bail()
        .isDate({format:"DD-MM-YYYY"}).withMessage("Date should be valid"),
    body("description")
        .optional()
        .notEmpty().withMessage("Description is required")
        .bail()
        .isLength({min:3}).withMessage("Description must have alteast 3 characters")
],requestValidationMiddleware,updateRecordController)

// delete record
router.delete("/:recordId",requireRoleMiddleware(Role.ADMIN),[
    param("recordId")
        .notEmpty().withMessage("Record Id is required")
        .isMongoId().withMessage("Invalid record Id ")
],requestValidationMiddleware,deleteRecordController)


// view records
router.get("/",[
    query("page")
        .optional()
        .isInt({min:1}).withMessage("Page must be a positive number"),
    query("limit")
        .optional()
        .isInt({min:1}).withMessage("Limit must be a positive number") 
],requestValidationMiddleware,getRecordsController)

// view record
router.get("/:recordId",[
    param("recordId")
        .isMongoId().withMessage("Invalid record Id")
],requestValidationMiddleware , getRecordController)

export {router as RecordRoutes};
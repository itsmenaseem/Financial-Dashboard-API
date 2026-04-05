"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecordRoutes = void 0;
const express_1 = require("express");
const require_role_midddleware_1 = require("../../middlewares/require-role.midddleware");
const role_type_1 = require("../../types/role.type");
const request_validaton_middleware_1 = require("../../middlewares/request-validaton.middleware");
const express_validator_1 = require("express-validator");
const transaction_type_1 = require("../../types/transaction.type");
const expense_category_type_1 = require("../../types/expense-category.type");
const income_category_type_1 = require("../../types/income-category.type");
const record_controller_1 = require("./record.controller");
const router = (0, express_1.Router)();
exports.RecordRoutes = router;
const transactionValue = Object.values(transaction_type_1.Transaction);
const expenseCat = Object.values(expense_category_type_1.Expense);
const incomeCat = Object.values(income_category_type_1.Income);
// create record
router.post("/", (0, require_role_midddleware_1.requireRoleMiddleware)(role_type_1.Role.ADMIN), [
    (0, express_validator_1.body)("amount")
        .notEmpty().withMessage("Amount is required")
        .bail()
        .isFloat({ gt: 0 }).withMessage("Amount must be a positive number"),
    (0, express_validator_1.body)("type")
        .notEmpty().withMessage("Type is required")
        .bail()
        .isIn(transactionValue).withMessage(`Type only can be value present in this array: [ ${transactionValue} ]`),
    (0, express_validator_1.body)("category")
        .notEmpty().withMessage("Category is required")
        .bail()
        .isIn([...expenseCat, ...incomeCat]).withMessage(`Category only can be value present in this array: [ ${[...expenseCat, ...incomeCat]} ]`),
    (0, express_validator_1.body)("date")
        .notEmpty().withMessage("Date is required")
        .bail()
        .isDate({ format: "DD-MM-YYYY" }).withMessage("Date should be valid"),
    (0, express_validator_1.body)("description")
        .notEmpty().withMessage("Description is required")
        .bail()
        .isLength({ min: 3 }).withMessage("Description must have alteast 3 characters"),
], request_validaton_middleware_1.requestValidationMiddleware, record_controller_1.createRecordController);
// filter records search by category or date or type
router.get("/search", [
    (0, express_validator_1.query)("type")
        .optional()
        .isIn(transactionValue).withMessage(`Type only can be value present in this array: [ ${transactionValue} ]`),
    (0, express_validator_1.query)("category")
        .optional()
        .isIn([...expenseCat, ...incomeCat]).withMessage(`Category only can be value present in this array: [ ${[...expenseCat, ...incomeCat]} ]`),
    (0, express_validator_1.query)("date")
        .optional()
        .isDate({ format: "DD-MM-YYYY" }).withMessage("Date should be valid"),
    (0, express_validator_1.query)("page")
        .optional()
        .isInt({ min: 1 }).withMessage("Page must be a positive number"),
    (0, express_validator_1.query)("limit")
        .optional()
        .isInt({ min: 1 }).withMessage("Limit must be a positive number")
], request_validaton_middleware_1.requestValidationMiddleware, record_controller_1.searchRecordsController);
// update record
router.patch("/:recordId", (0, require_role_midddleware_1.requireRoleMiddleware)(role_type_1.Role.ADMIN), [
    (0, express_validator_1.param)("recordId")
        .notEmpty().withMessage("Record Id is required")
        .isMongoId().withMessage("Invalid record Id "),
    (0, express_validator_1.body)("amount")
        .optional()
        .notEmpty().withMessage("Amount is required")
        .bail()
        .isFloat({ gt: 0 }).withMessage("Amount must be a positive number"),
    (0, express_validator_1.body)("type")
        .optional()
        .notEmpty().withMessage("Type is required")
        .bail()
        .isIn(transactionValue).withMessage(`Type only can be value present in this array: [ ${transactionValue} ]`),
    (0, express_validator_1.body)("category")
        .optional()
        .notEmpty().withMessage("Category is required")
        .bail()
        .isIn([...expenseCat, ...incomeCat]).withMessage(`Category only can be value present in this array: [ ${[...expenseCat, ...incomeCat]} ]`),
    (0, express_validator_1.body)("date")
        .optional()
        .notEmpty().withMessage("Date is required")
        .bail()
        .isDate({ format: "DD-MM-YYYY" }).withMessage("Date should be valid"),
    (0, express_validator_1.body)("description")
        .optional()
        .notEmpty().withMessage("Description is required")
        .bail()
        .isLength({ min: 3 }).withMessage("Description must have alteast 3 characters")
], request_validaton_middleware_1.requestValidationMiddleware, record_controller_1.updateRecordController);
// delete record
router.delete("/:recordId", (0, require_role_midddleware_1.requireRoleMiddleware)(role_type_1.Role.ADMIN), [
    (0, express_validator_1.param)("recordId")
        .notEmpty().withMessage("Record Id is required")
        .isMongoId().withMessage("Invalid record Id ")
], request_validaton_middleware_1.requestValidationMiddleware, record_controller_1.deleteRecordController);
// view records
router.get("/", [
    (0, express_validator_1.query)("page")
        .optional()
        .isInt({ min: 1 }).withMessage("Page must be a positive number"),
    (0, express_validator_1.query)("limit")
        .optional()
        .isInt({ min: 1 }).withMessage("Limit must be a positive number")
], request_validaton_middleware_1.requestValidationMiddleware, record_controller_1.getRecordsController);
// view record
router.get("/:recordId", [
    (0, express_validator_1.param)("recordId")
        .isMongoId().withMessage("Invalid record Id")
], request_validaton_middleware_1.requestValidationMiddleware, record_controller_1.getRecordController);
//# sourceMappingURL=record.route.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticateUserService = authenticateUserService;
exports.createUserService = createUserService;
exports.updateUserService = updateUserService;
exports.getAllUsersService = getAllUsersService;
exports.getUserService = getUserService;
const mongodb_1 = require("mongodb");
const bad_request_error_1 = require("../../errors/bad-request.error");
const unautorized_error_1 = require("../../errors/unautorized.error");
const user_repository_1 = require("./user.repository");
const not_found_error_1 = require("../../errors/not-found.error");
/**
 * Authenticates a user using email and password.
 *
 * @param email - User's registered email address
 * @param password - Plain text password provided during login
 * @returns Authenticated user document if credentials are valid
 * @throws UnauthorizedError if email or password is incorrect
 */
async function authenticateUserService(email, password) {
    const user = await (0, user_repository_1.findUserByEmail)(email);
    if (!user)
        throw new bad_request_error_1.BadRequestError("Invalid Credentials");
    const isMatchPassword = await user.comparePassword(password);
    if (!isMatchPassword)
        throw new bad_request_error_1.BadRequestError("Invalid Credentials");
    return user;
}
/**
 * Creates a new user after validating uniqueness of email.
 *
 * @param email - User's email address
 * @param password - Plain text password
 * @param role - User role
 * @param status - User status
 * @returns Newly created user document
 * @throws BadRequestError if email already exists
 */
async function createUserService(data) {
    const existingUser = await (0, user_repository_1.findUserByEmail)(data.email);
    if (existingUser)
        throw new bad_request_error_1.BadRequestError("Email already exists");
    try {
        const user = await (0, user_repository_1.createUser)(data);
        return user;
    }
    catch (error) {
        if (error instanceof mongodb_1.MongoServerError) {
            if (error.code === "11000")
                throw new bad_request_error_1.BadRequestError("Email already exists");
        }
        throw error;
    }
}
/**
 * Updates a user's role and/or status by user ID.
 *
 * @param id - User's unique identifier
 * @param role - (Optional) New role to assign to the user
 * @param status - (Optional) New status to assign to the user
 * @returns The updated user document
 * @throws BadRequestError if neither role nor status is provided
 * @throws NotFoundError if the user does not exist
 */
async function updateUserService(id, data) {
    const updateFiled = {};
    if (data.role === undefined && data.status === undefined) {
        throw new bad_request_error_1.BadRequestError("Nothing to update");
    }
    if (data.role !== undefined)
        updateFiled.role = data.role;
    if (data.status !== undefined)
        updateFiled.status = data.status;
    const updatedDoc = await (0, user_repository_1.updateUserById)(id, updateFiled);
    if (!updatedDoc)
        throw new not_found_error_1.NotFoundError();
    return updatedDoc;
}
/**
 * Retrieves a paginated list of users.
 *
 * @param page - Page number (starting from 1)
 * @param limit - Number of users to return per page
 * @returns Array of user documents for the requested page
 */
function getAllUsersService(page, limit) {
    return (0, user_repository_1.getAllUser)(page, limit);
}
/**
 * Retrieves a users.
 *
 * @param id - User's unique identifier
 * @throws NotFoundError if provided user's id does not exist
 * @returns User documents
 */
async function getUserService(id) {
    const user = await (0, user_repository_1.findUserById)(id);
    if (!user)
        throw new not_found_error_1.NotFoundError();
    if (user.status === "inactive")
        throw new unautorized_error_1.UnauthorizedError("Your account is inactive, please contact admin");
    return user;
}
//# sourceMappingURL=user.service.js.map
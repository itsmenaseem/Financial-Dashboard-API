import { UserDoc } from "./user.model";
import { UpdateUserInput } from "../../types/update-user-input";
import { CreateUserInput } from "../../types/create-user-input.type";
/**
 * Authenticates a user using email and password.
 *
 * @param email - User's registered email address
 * @param password - Plain text password provided during login
 * @returns Authenticated user document if credentials are valid
 * @throws UnauthorizedError if email or password is incorrect
 */
export declare function authenticateUserService(email: string, password: string): Promise<UserDoc>;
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
export declare function createUserService(data: CreateUserInput): Promise<UserDoc>;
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
export declare function updateUserService(id: string, data: UpdateUserInput): Promise<UserDoc>;
/**
 * Retrieves a paginated list of users.
 *
 * @param page - Page number (starting from 1)
 * @param limit - Number of users to return per page
 * @returns Array of user documents for the requested page
 */
export declare function getAllUsersService(page: number, limit: number): Promise<UserDoc[]>;
/**
 * Retrieves a users.
 *
 * @param id - User's unique identifier
 * @throws NotFoundError if provided user's id does not exist
 * @returns User documents
 */
export declare function getUserService(id: string): Promise<UserDoc>;
//# sourceMappingURL=user.service.d.ts.map
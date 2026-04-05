
import { MongoServerError } from "mongodb";
import { BadRequestError } from "../../errors/bad-request.error";
import { UnauthorizedError } from "../../errors/unautorized.error";
import {  UserDoc } from "./user.model";
import { createUser, findUserByEmail, findUserById, getAllUser, updateUserById } from "./user.repository";
import { NotFoundError } from "../../errors/not-found.error";
import { UpdateUserInput } from "../../types/update-user-input";
import { CreateUserInput } from "../../types/create-user-input.type";
import { Role } from "../../types/role.type";

/**
 * Authenticates a user using email and password.
 *
 * @param email - User's registered email address
 * @param password - Plain text password provided during login
 * @returns Authenticated user document if credentials are valid
 * @throws UnauthorizedError if email or password is incorrect
 */
export async function authenticateUserService(email:string,password:string):Promise<UserDoc>{
    const user = await findUserByEmail(email);
    if(!user)throw new BadRequestError("Invalid Credentials");
    const isMatchPassword = await user.comparePassword(password)
    if(!isMatchPassword)throw new BadRequestError("Invalid Credentials");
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

export async function createUserService(data:CreateUserInput):Promise<UserDoc>{
    const existingUser = await findUserByEmail(data.email);
    if(existingUser)throw new BadRequestError("Email already exists")
    try {
        const user = await createUser(data);
        return user
    } catch (error) {
        if(error instanceof MongoServerError){
            if(error.code === "11000")throw new BadRequestError("Email already exists")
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

export async function updateUserService(id:string,data:UpdateUserInput):Promise<UserDoc>{
    const updateFiled:UpdateUserInput = {}
    if(data.role === undefined && data.status === undefined){
        throw new BadRequestError("Nothing to update")
    }
    if(data.role !== undefined)updateFiled.role = data.role
    if(data.status !== undefined)updateFiled.status = data.status;
    const updatedDoc = await updateUserById(id,updateFiled);
    if(!updatedDoc)throw new NotFoundError("User not found");
    return updatedDoc;
}

/**
 * Retrieves a paginated list of users.
 *
 * @param page - Page number (starting from 1)
 * @param limit - Number of users to return per page
 * @returns Array of user documents for the requested page
 */

export  function getAllUsersService(page:number  , limit : number):Promise<UserDoc []>{
    return getAllUser(page,limit);
}

/**
 * Retrieves a users.
 *
 * @param id - User's unique identifier
 * @throws NotFoundError if provided user's id does not exist
 * @returns User documents 
 */

export  async function getUserService(id:string):Promise<UserDoc>{
    const user = await findUserById(id);
    if(!user)throw new NotFoundError("User not found");
    if(user.status === "inactive")throw new UnauthorizedError("Your account is inactive, please contact admin");
    return user;
}





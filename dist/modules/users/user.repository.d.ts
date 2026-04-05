import { CreateUserInput } from "../../types/create-user-input.type";
import { UpdateUserInput } from "../../types/update-user-input";
import { UserDoc } from "./user.model";
export declare function findUserByEmail(email: string): Promise<UserDoc | null>;
export declare function findUserById(id: string): Promise<UserDoc | null>;
export declare function createUser(data: CreateUserInput): Promise<UserDoc>;
export declare function getAllUser(page: number, limit: number): Promise<UserDoc[]>;
export declare function updateUserById(id: string, data: UpdateUserInput): Promise<UserDoc | null>;
//# sourceMappingURL=user.repository.d.ts.map